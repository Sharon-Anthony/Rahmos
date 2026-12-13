import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactPanel } from "@/components/sections/ContactPanel";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: "Talk to Rahmos about company setup, visas, bank accounts and accounting in the UAE. Free first consultation and a reply within one business day.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" lead="Tell us about your business and we will recommend a structure." />
      <ContactPanel overlap={false} />
    </>
  );
}