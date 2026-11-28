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
const MAX_TRACKED_KEYS = 5000;

// Best-effort per-instance limiter. On serverless hosts each instance has its
// own memory, so this only blunts bursts from one client; distributed floods
// are for Turnstile (or the host's firewall), not for a global cap that would
// let one attacker block every parent.
const recent = new Map<string, number[]>(); // insertion order = oldest first

function rateLimited(key: string): boolean {
  const now = Date.now();
  const live = (t: number) => now - t < WINDOW_MS;

  const hits = (recent.get(key) ?? []).filter(live);
  hits.push(now);
  recent.delete(key); // re-insert so this key becomes the newest
  recent.set(key, hits);

  // Bound memory: drop expired keys, then evict the oldest ones.
  if (recent.size > MAX_TRACKED_KEYS) {
    for (const [k, ts] of recent) if (!ts.some(live)) recent.delete(k);
    for (const k of recent.keys()) {
      if (recent.size <= MAX_TRACKED_KEYS) break;
      recent.delete(k);
    }
  }
  return hits.length > MAX_PER_WINDOW;
}

/**
 * Key-independent ceiling on emails actually sent per window (per instance).
 * Only successful sends are counted, so rejected or spoofed requests can't use
 * it to lock legitimate parents out; it just bounds inbox flooding.
 */
const MAX_SENDS_PER_WINDOW = 40;
let sends: number[] = [];

function sendCeilingReached(): boolean {
  const now = Date.now();
  sends = sends.filter((t) => now - t < WINDOW_MS);
  return sends.length >= MAX_SENDS_PER_WINDOW;
}

function recordSend(): void {
  sends.push(Date.now());
}

/**
 * Client IP for rate limiting. Set TRUSTED_IP_HEADER to the header your host
 * sets and overwrites (e.g. "x-real-ip" or "x-vercel-forwarded-for"). Otherwise
 * use the right-most X-Forwarded-For hop, the one added by the proxy in front
 * of the app; the left-most entry is client-controlled.
 */
function clientIp(h: Headers): string {
  const trusted = process.env.TRUSTED_IP_HEADER;
  const fromTrusted = trusted ? h.get(trusted)?.trim() : undefined;
  if (fromTrusted) return fromTrusted;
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
  if (rateLimited(clientIp(h)) || sendCeilingReached()) {
    return { status: "error", reason: "rateLimited", values };
  }

  const result = await sendEmail(`طلب زيارة جديد — ${values.parentName}`, emailText(values, locale));
  if (result === "sent") recordSend();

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
