/**
 * Business facts used across the site.
 * `null` = not yet provided by the client. The UI shows these as pending
 * instead of inventing values.
 */
export const site = {
  phone: null as string | null, // e.g. "+20 1X XXXX XXXX"
  whatsapp: null as string | null, // digits only, international format, e.g. "2010XXXXXXXX"
  email: null as string | null,
  instagram: null as string | null,
  facebook: null as string | null,
  mapsUrl: null as string | null,
};

export function whatsappHref(): string | null {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}` : null;
}

export function phoneHref(): string | null {
  return site.phone ? `tel:${site.phone.replace(/\s+/g, "")}` : null;
}
