import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Enquiry } from "@/components/sections/Enquiry";
import { otherJurisdictions } from "@/content/otherJurisdictions";
import styles from "@/components/sections/Jurisdictions.module.css";


export const metadata: Metadata = pageMeta({
  title: "Other jurisdictions we consult for",
  description: "Beyond the UAE, Rahmos advises on company formation and structuring in jurisdictions around the world.",
  path: "/other-jurisdictions/",
});

export default function OtherJurisdictionsPage() {
  return (
    <>
      <PageHeader
        title="Other jurisdictions we consult for"
        lead="Beyond the UAE, we advise on company formation and structuring in these jurisdictions."
      />
      <section className={styles.section}>
        <Container>
          <ul className={styles.grid}>
            {otherJurisdictions.map((j) => (
              <li key={j.iso} className={styles.card}>
                <span className={`fi fi-${j.iso} ${styles.flag}`} aria-hidden="true" />
                <h3>{j.name}</h3>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <Enquiry heading="Tell us which jurisdiction you are considering" />
    </>
  );
}