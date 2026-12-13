import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Jurisdictions } from "@/components/sections/Jurisdictions";
import { notFound } from "next/navigation";
import { services } from "@/content/services";
import { getServiceDetail } from "@/content/serviceDetails";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { Enquiry } from "@/components/sections/Enquiry";
import { OtherJurisdictionsLink } from "@/components/sections/OtherJurisdictionsLink";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  const detail = getServiceDetail(slug);
  if (!service || !detail) return {};
  const path = `/services/${slug}/`;
  if (slug === "company-setup") {
    return pageMeta({
      title: "Dubai Company Formation Consultant",
      description: "UAE company setup consultant for mainland and free zone companies. Dubai business setup advisory from start to finish.",
      path,
    });
  }
  return pageMeta({ title: service.title, description: detail.intro, path });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const i = services.findIndex((s) => s.slug === slug);
  const detail = getServiceDetail(slug);
  if (i < 0 || !detail) notFound();

  return (
    <>
      <ServiceDetail
        service={services[i]}
        detail={detail}
        prev={services[(i - 1 + services.length) % services.length]}
        next={services[(i + 1) % services.length]}
      />
      {slug === "global-company-setup" && <Jurisdictions />}
      {slug === "company-setup" && <OtherJurisdictionsLink />}
      <Enquiry heading={`Ready to talk about ${services[i].title.toLowerCase()}?`} />
    </>
  );
}