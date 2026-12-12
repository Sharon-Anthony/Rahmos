import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import styles from "./OtherJurisdictionsLink.module.css";

export function OtherJurisdictionsLink() {
  return (
    <section className={styles.section}>
      <Container className={styles.box}>
        <div>
          <h2>Looking beyond the UAE?</h2>
          <p>We also consult on company formation in 16 other jurisdictions.</p>
        </div>
        <Button href="/other-jurisdictions/">View other jurisdictions</Button>
      </Container>
    </section>
  );
}