import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { otherJurisdictions } from "@/content/otherJurisdictions";
import styles from "./GlobalReach.module.css";

const half = Math.ceil(otherJurisdictions.length / 2);
const rowA = otherJurisdictions.slice(0, half);
const rowB = otherJurisdictions.slice(half);

function Row({ items, reverse }: { items: typeof otherJurisdictions[number][]; reverse?: boolean }) {
  return (
    <div className={styles.row} aria-hidden="true">
      <ul className={`${styles.track} ${reverse ? styles.reverse : ""}`}>
        {[0, 1].map((copy) =>
          items.map((j) => (
            <li key={`${copy}-${j.iso}`} className={`${styles.chip} ${copy ? styles.dup : ""}`}>
              <span className={`fi fi-${j.iso} ${styles.flag}`} />
              {j.name}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export function GlobalReach() {
  return (
    <section className={styles.section} aria-labelledby="reach-title">
      <Container className={styles.head}>
        <p className={styles.eyebrow}>Beyond the UAE</p>
        <h2 id="reach-title">
          Your business doesn&apos;t stop at <em>one border.</em>
        </h2>
        <p className={styles.lead}>
          From Singapore to the Cayman Islands, we consult on company formation
          and structuring in {otherJurisdictions.length} other jurisdictions.
        </p>
        <div className={styles.cta}>
          <Button href="/other-jurisdictions/" tone="dark">Explore all jurisdictions</Button>
        </div>
      </Container>

      <Row items={rowA} />
      <Row items={rowB} reverse />

      <ul className={styles.sr}>
        {otherJurisdictions.map((j) => <li key={j.iso}>{j.name}</li>)}
      </ul>
    </section>
  );
}