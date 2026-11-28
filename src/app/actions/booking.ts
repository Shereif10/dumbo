"use server";

import { headers } from "next/headers";
import {
  type BookingState,
  type BookingValues,
  normalizePhone,
  readValues,
  sanitize,
  validate,
} from "@/lib/booking";

const MIN_FILL_MS = 3000; // faster than this is almost certainly a bot
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_GLOBAL_PER_WINDOW = 60; // overall cap, so spoofed IPs can't flood the inbox
const MAX_TRACKED_KEYS = 5000;

// Best-effort per-instance limiter. On serverless hosts each instance has its
// own memory, so this only blunts bursts; Turnstile is the stronger layer.
const recent = new Map<string, number[]>();
let globalHits: number[] = [];

function rateLimited(key: string): boolean {
  const now = Date.now();
  const live = (t: number) => now - t < WINDOW_MS;

  globalHits = globalHits.filter(live);
  globalHits.push(now);

  // Drop expired entries so the map can't grow without bound.
  if (recent.size >= MAX_TRACKED_KEYS) {
    for (const [k, ts] of recent) if (!ts.some(live)) recent.delete(k);
    if (recent.size >= MAX_TRACKED_KEYS) recent.clear();
  }

  const hits = (recent.get(key) ?? []).filter(live);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > MAX_PER_WINDOW || globalHits.length > MAX_GLOBAL_PER_WINDOW;
}

/**
 * Client IP as seen by the hosting proxy. The left-most X-Forwarded-For entry
 * is client-controlled, so use the platform header or the right-most entry
 * (the one appended by the proxy in front of the app).
 */
function clientIp(h: Headers): string {
  const platform = h.get("x-real-ip") ?? h.get("x-vercel-forwarded-for");
  if (platform) return platform.trim();
  const chain = h.get("x-forwarded-for")?.split(",").map((s) => s.trim()).filter(Boolean);
  return chain?.at(-1) ?? "unknown";
}

const programLabel: Record<string, string> = {
  baby: "Baby Class",
  toddler: "Toddler Class",
  preschool: "Preschool",
  unsure: "Not sure / مش متأكد",
};

function emailText(v: BookingValues, locale: string): string {
  return [
    `New visit request (${locale.toUpperCase()} site)`,
    "",
    `Parent: ${v.parentName}`,
    `Phone: ${normalizePhone(v.phone)}${v.isWhatsapp ? " (WhatsApp)" : ""}`,
    `Child's age: ${v.childAge}`,
    `Class: ${programLabel[v.program] ?? v.program}`,
    `Best time to call: ${v.contactTime || "-"}`,
    "",
    v.message ? `Message:\n${v.message}` : "No message.",
  ].join("\n");
}

async function sendEmail(subject: string, text: string): Promise<"sent" | "notConfigured" | "failed"> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_TO_EMAIL;
  const from = process.env.BOOKING_FROM_EMAIL;
  if (!key || !to || !from) return "notConfigured";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: to.split(",").map((s) => s.trim()), subject, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[booking] email provider error", res.status, await res.text());
      return "failed";
    }
    return "sent";
  } catch (err) {
    console.error("[booking] email request failed", err);
    return "failed";
  }
}

export async function submitBooking(_prev: BookingState, form: FormData): Promise<BookingState> {
  const locale = String(form.get("locale") ?? "ar");

  // Spam traps: hidden honeypot field and minimum fill time. Pretend success.
  if (String(form.get("website") ?? "") !== "") return { status: "success" };
  const startedAt = Number(form.get("startedAt"));
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) return { status: "success" };

  const values = sanitize(readValues(form));
  const fieldErrors = validate(values, form.get("consent") === "on");
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", reason: "validation", fieldErrors, values };
  }

  const h = await headers();
  if (rateLimited(clientIp(h))) return { status: "error", reason: "rateLimited", values };

  const result = await sendEmail(`طلب زيارة جديد — ${values.parentName}`, emailText(values, locale));

  if (result === "notConfigured") {
    if (process.env.NODE_ENV !== "production") {
      // Local development: show the request in the server log instead of emailing.
      console.info("[booking] email not configured; request received:\n" + emailText(values, locale));
      return { status: "success" };
    }
    console.error("[booking] RESEND_API_KEY / BOOKING_TO_EMAIL / BOOKING_FROM_EMAIL missing");
    return { status: "error", reason: "notConfigured", values };
  }
  if (result === "failed") return { status: "error", reason: "failed", values };
  return { status: "success" };
}
