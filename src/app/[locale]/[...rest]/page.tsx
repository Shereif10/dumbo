import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

// Static export needs at least one path per dynamic route; this one only
// renders the localized not-found page.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale, rest: ["not-found"] }));
}

// Unknown paths under a locale render the localized not-found page.
export default function CatchAll() {
  notFound();
}
