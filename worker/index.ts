/**
 * Cloudflare Worker that receives the booking form from the static site and
 * emails it through Resend. The Resend key lives only here (a Worker secret).
 */
import { type BookingState, readValues, sanitize, validate } from "../src/lib/booking";
import { bookingEmailText, bookingSubject } from "../src/lib/booking-email";

interface Env {
  RESEND_API_KEY: string;
  BOOKING_TO_EMAIL: string;
  BOOKING_FROM_EMAIL: string;
  ALLOWED_ORIGINS: string; // comma-separated
}

const MIN_FILL_MS = 3000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_SENDS_PER_WINDOW = 40;
const MAX_BODY_BYTES = 8 * 1024;

// Best-effort per-isolate limiter; a Turnstile check is the stronger next step.
const recent = new Map<string, number[]>();
let sends: number[] = [];

function rateLimited(key: string): boolean {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.delete(key);
  recent.set(key, hits);
  if (recent.size > 5000) recent.delete(recent.keys().next().value as string);
  return hits.length > MAX_PER_WINDOW;
}

function json(body: BookingState, origin: string | null, status = 200): Response {
  const headers: Record<string, string> = { "Content-Type": "application/json", Vary: "Origin" };
  if (origin) headers["Access-Control-Allow-Origin"] = origin;
  return new Response(JSON.stringify(body), { status, headers });
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin");
    const allowed = env.ALLOWED_ORIGINS.split(",").map((s) => s.trim());
    const okOrigin = origin && allowed.includes(origin) ? origin : null;

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: okOrigin
          ? {
              "Access-Control-Allow-Origin": okOrigin,
              "Access-Control-Allow-Methods": "POST",
              "Access-Control-Max-Age": "86400",
              Vary: "Origin",
            }
          : {},
      });
    }
    if (request.method !== "POST" || !okOrigin) return new Response("Not found", { status: 404 });

    const length = Number(request.headers.get("Content-Length") ?? 0);
    if (length > MAX_BODY_BYTES) return json({ status: "error", reason: "failed" }, okOrigin, 413);

    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      return json({ status: "error", reason: "failed" }, okOrigin, 400);
    }

    const locale = String(form.get("locale") ?? "ar");
    // Spam traps: honeypot and minimum fill time. Pretend success.
    if (String(form.get("website") ?? "") !== "") return json({ status: "success" }, okOrigin);
    const startedAt = Number(form.get("startedAt"));
    if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
      return json({ status: "success" }, okOrigin);
    }

    const values = sanitize(readValues(form));
    const fieldErrors = validate(values, form.get("consent") === "on");
    if (Object.keys(fieldErrors).length > 0) {
      return json({ status: "error", reason: "validation", fieldErrors, values }, okOrigin);
    }

    const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
    const now = Date.now();
    sends = sends.filter((t) => now - t < WINDOW_MS);
    if (rateLimited(ip) || sends.length >= MAX_SENDS_PER_WINDOW) {
      return json({ status: "error", reason: "rateLimited", values }, okOrigin);
    }

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: env.BOOKING_FROM_EMAIL,
          to: env.BOOKING_TO_EMAIL.split(",").map((s) => s.trim()),
          subject: bookingSubject(values),
          text: bookingEmailText(values, locale),
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) {
        console.error("[booking] resend error", res.status, await res.text());
        return json({ status: "error", reason: "failed", values }, okOrigin);
      }
      sends.push(Date.now());
      return json({ status: "success" }, okOrigin);
    } catch (err) {
      console.error("[booking] request failed", err);
      return json({ status: "error", reason: "failed", values }, okOrigin);
    }
  },
};

export default worker;
