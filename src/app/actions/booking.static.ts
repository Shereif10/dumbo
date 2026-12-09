import { type BookingState, readValues } from "@/lib/booking";

/**
 * Static-export stand-in for the booking Server Action. With
 * NEXT_PUBLIC_BOOKING_ENDPOINT set it posts the form to the Cloudflare Worker
 * (see /worker); without it the form shows its "sending unavailable" state.
 */
export async function submitBooking(_prev: BookingState, form: FormData): Promise<BookingState> {
  const endpoint = process.env.NEXT_PUBLIC_BOOKING_ENDPOINT;
  if (!endpoint) return { status: "error", reason: "notConfigured" };
  try {
    const res = await fetch(endpoint, { method: "POST", body: form });
    const data = (await res.json()) as BookingState;
    if (data.status === "error" && !data.values) return { ...data, values: readValues(form) };
    return data;
  } catch {
    return { status: "error", reason: "failed", values: readValues(form) };
  }
}
