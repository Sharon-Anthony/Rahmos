import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: "How Rahmos Consultancies collects, uses and protects the details you share through our enquiry form or WhatsApp.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" lead="How we handle the details you share with us." />
      <Container>
        <div style={{ display: "grid", gap: "1rem", padding: "3rem 0" }}>
          <p>We collect the details you send through our enquiry form or WhatsApp, such as your name, email, phone number and message.</p>
          <p>We use them to reply to your enquiry and provide the services you ask for. We do not sell your information.</p>
          <p>Our enquiry form is provided by Refrens and protected by Google reCAPTCHA. These providers may process your data under their own policies.</p>
          <p>To access, correct or delete your information, contact us through our Contact page.</p>
        </div>
      </Container>
    </>
  );
}