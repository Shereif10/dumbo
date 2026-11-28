export const navItems = [
  { key: "about", href: "/about" },
  { key: "programs", href: "/programs" },
  { key: "learning", href: "/learning" },
  { key: "facilities", href: "/facilities" },
  { key: "safety", href: "/safety" },
  { key: "services", href: "/services" },
  { key: "team", href: "/team" },
  { key: "gallery", href: "/gallery" },
  { key: "admissions", href: "/admissions" },
  { key: "contact", href: "/contact" },
] as const;

/** Shown in the desktop header; the rest live in the menu and footer. */
export const headerNavKeys = ["about", "programs", "learning", "safety", "services", "admissions"] as const;

export const bookHref = "/contact";
