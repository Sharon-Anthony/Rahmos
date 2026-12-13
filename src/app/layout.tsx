import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/inter";
import "@/styles/tokens.css";
import "@/styles/global.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/content/site";
import { Loader } from "@/components/ui/Loader";
import "flag-icons/css/flag-icons.min.css";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { DEFAULT_TITLE, OG_IMAGE, SITE_URL, organizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: site.name,
  title: { default: DEFAULT_TITLE, template: `%s | ${site.shortName}` },
  description: site.tagline,
  // Site-wide fallbacks. Each page sets its own canonical, openGraph and twitter via pageMeta().
  openGraph: { type: "website", siteName: site.name, title: DEFAULT_TITLE, description: site.tagline, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: site.tagline, images: [OG_IMAGE.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = { themeColor: "#0f2440" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          // "<" is escaped so no string in the data can ever close the script tag
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()).replace(/</g, "\\u003c") }}
        />
        <Loader />
        <a href="#main" className="visually-hidden">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}