export const BUSINESS = {
  name: "African Afro Barbershop",
  tagline: "FRESH CUTS. CLEAN LINES. CONFIDENT STYLE.",
  street: "465 W Boughton Rd",
  cityLine: "Bolingbrook, IL 60440",
  country: "USA",
  phones: [
    { display: "(331) 253-7130", href: "tel:+13312537130" },
    { display: "(331) 757-5912", href: "tel:+13317575912" },
  ],
  directions:
    "https://www.google.com/maps/search/?api=1&query=465+W+Boughton+Rd+Bolingbrook+IL+60440",
  mapEmbed:
    "https://www.google.com/maps?q=465+W+Boughton+Rd,+Bolingbrook,+IL+60440&output=embed",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
] as const;

export const SERVICE_NAMES = [
  "Haircuts",
  "Fade Haircuts",
  "Beard Trims",
  "Lineups",
  "Hot Towel Shaves",
  "Kids' Cuts",
] as const;
