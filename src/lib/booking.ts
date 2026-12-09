/** Shared types and validation for the booking form (used by client and server). */

export const programOptions = ["baby", "toddler", "nursery", "preschool", "unsure"] as const;
export const contactTimeOptions = ["morning", "afternoon", "evening"] as const;

export type BookingField = "parentName" | "phone" | "childAge" | "program" | "consent";
export type FieldError = "required" | "invalidPhone" | "tooLong";

export type BookingValues = {
  parentName: string;
  phone: string;
  isWhatsapp: boolean;
  childAge: string;
  program: string;
  contactTime: string;
  message: string;
};

export type BookingState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      reason: "validation" | "rateLimited" | "notConfigured" | "failed";
      fieldErrors?: Partial<Record<BookingField, FieldError>>;
      values?: BookingValues;
    };

const LIMITS = { parentName: 80, phone: 25, childAge: 40, message: 1000 };

/** Accepts Egyptian local (01xxxxxxxxx) and international numbers; digits, spaces, +, - only. */
export function normalizePhone(raw: string): string | null {
  const trimmed = raw.trim();
  if (!/^[+\d][\d\s-]*$/.test(trimmed)) return null;
  const digits = trimmed.replace(/[^\d]/g, "");
  if (digits.length < 10 || digits.length > 15) return null;
  return trimmed.startsWith("+") ? `+${digits}` : digits;
}

export function readValues(form: FormData): BookingValues {
  const s = (k: string) => String(form.get(k) ?? "").trim();
  return {
    parentName: s("parentName"),
    phone: s("phone"),
    isWhatsapp: form.get("isWhatsapp") === "on",
    childAge: s("childAge"),
    program: s("program"),
    contactTime: s("contactTime"),
    message: s("message"),
  };
}

export function validate(v: BookingValues, consent: boolean) {
  const errors: Partial<Record<BookingField, FieldError>> = {};
  if (!v.parentName) errors.parentName = "required";
  else if (v.parentName.length > LIMITS.parentName) errors.parentName = "tooLong";

  if (!v.phone) errors.phone = "required";
  else if (v.phone.length > LIMITS.phone || !normalizePhone(v.phone)) errors.phone = "invalidPhone";

  if (!v.childAge) errors.childAge = "required";
  else if (v.childAge.length > LIMITS.childAge) errors.childAge = "tooLong";

  if (!(programOptions as readonly string[]).includes(v.program)) errors.program = "required";
  if (!consent) errors.consent = "required";
  return errors;
}

export function sanitize(v: BookingValues): BookingValues {
  return {
    ...v,
    contactTime: (contactTimeOptions as readonly string[]).includes(v.contactTime) ? v.contactTime : "",
    message: v.message.slice(0, LIMITS.message),
  };
}
