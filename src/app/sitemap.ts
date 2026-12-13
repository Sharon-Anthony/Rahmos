import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static"; // required for `output: "export"`

// Add new top-level pages here. Service pages are picked up automatically from content/services.
const pages = ["/", "/services/", "/about/", "/contact/", "/other-jurisdictions/", "/privacy/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const urls = [...pages, ...services.map((s) => `/services/${s.slug}/`)];
  return urls.map((path) => ({ url: absoluteUrl(path) }));
}