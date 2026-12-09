import { type BookingValues, normalizePhone } from "@/lib/booking";

const programLabel: Record<string, string> = {
  baby: "Baby Class",
  toddler: "Toddler Class",
  nursery: "Nursery Class",
  preschool: "Preschool",
  unsure: "Not sure / مش متأكد",
};

export function bookingSubject(v: BookingValues): string {
  return `طلب زيارة جديد — ${v.parentName}`;
}

export function bookingEmailText(v: BookingValues, locale: string): string {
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
