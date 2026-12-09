/**
 * Business facts used across the site.
 * `null` = not yet provided by the client. The UI shows these as pending
 * instead of inventing values.
 */
export const site = {
  // Local format. The first one is used for the "Call" button.
  phones: [
    { key: "landline", number: "0133200040" },
    { key: "mobile", number: "01515290389" },
  ] as const,
  whatsapp: "201515290389" as string | null, // digits only, international format (same as the mobile)
  email: "dumbocollege@gmail.com" as string | null,
  instagram: "https://www.instagram.com/dumbo.college" as string | null,
  tiktok: "https://www.tiktok.com/@dumbo.collage" as string | null,
  facebook: null as string | null,
  mapsUrl: "https://maps.app.goo.gl/JPDeBvmVTS6G5CzZ9?g_st=ac" as string | null,
};

export function whatsappHref(): string | null {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}` : null;
}

export function telHref(number: string): string {
  return `tel:${number.replace(/\s+/g, "")}`;
}

/** Egyptian local number to international format: 0133200040 -> +20133200040. */
export function intlPhone(number: string): string {
  return `+20${number.replace(/\s+/g, "").replace(/^0/, "")}`;
}

export function phoneHref(): string | null {
  const first = site.phones[0];
  return first ? telHref(first.number) : null;
}
