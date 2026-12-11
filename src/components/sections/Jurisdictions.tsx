import { jurisdictions } from "@/content/jurisdictions";
import { Container } from "@/components/ui/Container";
import styles from "./Jurisdictions.module.css";

export function Jurisdictions() {
  return (
    <section className={styles.section} aria-labelledby="juris">
      <Container>
        <h2 id="juris">Where we can set you up</h2>
        <p className={styles.lead}>
          Choose a jurisdiction, or let us recommend one for your business.
        </p>
        <ul className={styles.grid}>
          {jurisdictions.map((j) => (
            <li key={j.iso} className={styles.card}>
              <span className={`fi fi-${j.iso} ${styles.flag}`} aria-hidden="true" />
              <h3>{j.name}</h3>
              <p>{j.note}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}