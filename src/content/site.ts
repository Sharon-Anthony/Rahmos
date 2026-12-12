// Company-wide facts. Anything marked TODO is not in the brochure and must be supplied by the client.
export const site = {
  name: "Rahmos Consultancies LLC",
  shortName: "Rahmos",
  descriptor: "Corporate Services & Management Consultancy",
  tagline: "Your trusted partner for company setup, compliance & business growth in the UAE and around the world.",
  founded: 2020,
  hq: "Dubai, United Arab Emirates",
  // entityType: "Limited Liability Company (LLC)",
  coreBusiness: "CSP & Management Consulting",
  coverage: "UAE, GCC & Global",
  contact: {
    phone: "+971 54 200 4989",
    whatsapp: "971542004989",
    email: "info@rahmosconsultancies.com",
    address: "Amber Tower, Ajman, UAE",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/your-page",
    instagram: "https://www.instagram.com/your-page",
    facebook: "https://www.facebook.com/your-page",
    x: "",
  } as Record<string, string>,// linkedin, instagram... add when available
  disclaimer:
    "This site is for general information only and does not constitute legal, tax or investment advice.",
} as const;

export const nav: ReadonlyArray<{ label: string; href: string; dropdown?: boolean }> = [
  { label: "Services", href: "/services/", dropdown: true },
  { label: "Golden Visa", href: "/services/golden-visa/" },
  { label: "Trademark", href: "/services/trademark-registration/" },
  { label: "Global Setup", href: "/services/global-company-setup/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export const heroFacts = [
  { label: "Based in", value: "Dubai, United Arab Emirates" },
  { label: "Operating", value: "UAE & Globally" },
  { label: "Focus", value: "CSP · Management Consulting" },
] as const;


