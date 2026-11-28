import type { BookingState } from "@/lib/booking";

/**
 * Static (GitHub Pages) stand-in for the booking Server Action, which needs a
 * server. The form shows its "sending unavailable — message or call us" state.
 */
export async function submitBooking(): Promise<BookingState> {
  return { status: "error", reason: "notConfigured" };
}
