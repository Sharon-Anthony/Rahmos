import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { ServicesList } from "@/components/sections/ServicesList";
import { Process } from "@/components/sections/Process";
import { WhyUs } from "@/components/sections/WhyUs";
import { Coverage } from "@/components/sections/Coverage";
import { Enquiry } from "@/components/sections/Enquiry";
import { CallBand } from "@/components/sections/CallBand";
import { GlobalReach } from "@/components/sections/GlobalReach";
import { StrategicPartners } from "@/components/sections/StrategicPartners";

export const metadata: Metadata = pageMeta({ path: "/" });

export default function Home() {
  return (
    <>
      <Hero />
      <Coverage />
      <CallBand />
      <ServicesList title="What we do" />

      <WhyUs />
      <StrategicPartners />
      <Process />
      <GlobalReach />
      <Enquiry />
    </>
  );
}