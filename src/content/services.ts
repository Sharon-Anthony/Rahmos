export type Service = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
};

export const services: Service[] = [
  {
    slug: "company-setup",
    title: "Company setup & formation",
    summary:
      "End-to-end incorporation across UAE mainland and free zone jurisdictions: trade name reservation, initial approval, licensing and company registration, plus offshore structures where suitable.",
    tags: ["Mainland", "Free zone", "Offshore"],
  },
  {
    slug: "visa-processing",
    title: "Visa processing",
    summary:
      "family and dependent visas" +"→" + "Investor, partner, employment and family dependent visa services: entry permits, medical testing, Emirates ID, visa stamping and residency renewals, managed from start to finish.",
    tags: ["Investor", "Employment", "Family"],
  },
  {
    slug: "bank-accounts",
    title: "Bank account processing",
    summary:
      "Corporate bank account opening support: document preparation, bank selection and introductions, KYC coordination and follow-up until the account is active.",
    tags: ["KYC support", "Bank liaison"],
  },
  {
    slug: "accounting",
    title: "Accounting & bookkeeping",
    summary:
      "Ongoing accounting and bookkeeping aligned with UAE standards, plus management reporting that keeps owners informed and audit-ready.",
    tags: ["Bookkeeping", "Management reports"],
  },
  {
    slug: "tax-advisory",
    title: "Tax advisory: VAT, CT & Invoice",
    summary:
      "VAT registration and filing, UAE Corporate Tax registration and compliance, transfer pricing guidance where relevant, and FTA liaison on your behalf.",
    tags: ["VAT", "Corporate tax", "Invoice", "FTA"],
  },
  {
    slug: "consulting-compliance",
    title: "Management consulting & PRO services",
    summary:
      "Corporate secretarial, licence renewals, establishment card processing, and management advisory to support structure, growth and governance decisions.",
    tags: ["PRO", "Renewals", "Advisory"],
  },
    {
    slug: "golden-visa",
    title: "Golden Visa",
    summary:
      "Long-term UAE residency for investors, entrepreneurs, skilled professionals and property owners, with the full application managed for you.",
    tags: ["Investor", "Entrepreneur", "Talent"],
  },
  {
    slug: "pro-services",
    title: "PRO services",
    summary:
      "Government paperwork handled for you: licence renewals, establishment cards, document attestation, amendments and typing-centre work.",
    tags: ["Renewals", "Attestation", "Amendments"],
  },
  {
    slug: "trademark-registration",
    title: "Trademark registration",
    summary:
      "Protect your brand name and logo in the UAE: availability search, filing, follow-up with the authority and registration certificate.",
    tags: ["Brand search", "Filing", "Renewals"],
  },
  {
    slug: "global-company-setup",
    title: "Global company setup",
    summary:
      "Company formation in leading offshore and international jurisdictions, with a clear breakdown of options by country.",
    tags: ["Offshore", "International", "20 jurisdictions"],
  },
];
