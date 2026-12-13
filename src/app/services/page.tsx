import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { ServicesList } from "@/components/sections/ServicesList";
import { Process } from "@/components/sections/Process";
import { Enquiry } from "@/components/sections/Enquiry";

export const metadata: Metadata = pageMeta({
  title: "Services",
  description: "Company setup, visa processing, bank accounts, accounting and tax advisory under one roof in the UAE.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Services" lead="Setup, visas, banking, accounting and tax under one roof." />
      <ServicesList lead="Each service can be taken on its own or as part of a full setup." cta={false} />
      <Process />
      <Enquiry heading="Not sure which service you need?" />
    </>
  );
}
