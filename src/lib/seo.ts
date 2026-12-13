import type { Metadata } from "next";
import { site } from "@/content/site";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rahmosconsultancies.com").replace(/\/+$/, "");

export const DEFAULT_TITLE = `${site.name} | Company setup & corporate services in Dubai`;

export const OG_IMAGE = {
  url: "/images/og.jpg",
  width: 1200,
  height: 630,
  alt: `${site.name}: company setup & corporate services in the UAE`,
};

export const normalizePath = (path: string) => {
  const p = path.startsWith("/") ? path : `/${path}`;
  return p === "/" || p.endsWith("/") ? p : `${p}/`;
};

export const absoluteUrl = (path: string) => `${SITE_URL}${normalizePath(path)}`;

export const clip = (text: string, max = 160) => {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:\s-]+$/, "")}…`;
};

export function pageMeta({
  title,
  description = site.tagline,
  path,
}: {
  title?: string;
  description?: string;
  path: string;
}): Metadata {
  const desc = clip(description);
  const fullTitle = title ? `${title} | ${site.shortName}` : DEFAULT_TITLE;
  const url = absoluteUrl(path);

  return {
    ...(title ? { title } : {}),
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: fullTitle,
      description: desc,
      url,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [OG_IMAGE.url],
    },
  };
}

export function organizationJsonLd() {
  const sameAs = Object.values(site.social).filter((u) => u && !u.includes("your-page"));
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: site.name,
    alternateName: site.shortName,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    description: site.tagline,
    foundingDate: String(site.founded),
    telephone: site.contact.phone,
    email: site.contact.email,
    address: { "@type": "PostalAddress", addressCountry: "AE" },
    areaServed: ["AE", "Gulf Cooperation Council", "Worldwide"],
    ...(sameAs.length ? { sameAs } : {}),
  };
}