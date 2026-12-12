"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { partners } from "@/content/partners";
import styles from "./StrategicPartners.module.css";

// inner → outer ring. r = radius (% of stage), t = seconds per turn
const rings = [
  { label: "Banking & fintech", r: 16.5, t: 40, files: ["emirates-nbd", "wio", "fab", "mashreq", "rakbank", "hubpay"] },
  { label: "Authorities & finance", r: 30, t: 55, files: ["dubai-economy-tourism", "rak-icc", "difc", "lighthouse-canton"] },
  { label: "Free zones", r: 42, t: 70, files: ["dmcc", "meydan-fz", "ifza", "dubai-airport-freezone", "jafza", "masdar-city", "rakez"] },
];
const nameOf = (file: string) => partners.find((p) => p.file === file)?.name ?? file;

// Logo sizes: 1 = full, 0.7 = 30% smaller. Change only the numbers.
const size: Record<string, number> = {
  "emirates-nbd": 1,
  wio: 0.6,
  fab: 0.6,
  mashreq: 1,
  rakbank: 1,
  hubpay: 1,
  dmcc: 0.75,
  "meydan-fz": 1,
  ifza: 1,
  "dubai-airport-freezone": 1,
  jafza: 1,
  "dubai-economy-tourism": 0.7,
  "rak-icc": 0.7,
  difc: 1.5,
  "masdar-city": 1,
  rakez: 1,
  "lighthouse-canton": 0.7,
};

export function StrategicPartners() {
  const [active, setActive] = useState<number | null>(null);

  // click outside the filter buttons (or press Esc) to reset
  useEffect(() => {
    if (active === null) return;
    const onDown = (e: Event) => {
      if (!(e.target as Element).closest("[data-ring-tab]")) setActive(null);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setActive(null); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section className={styles.section} aria-labelledby="partners-title">
      <Container>
        <div className={styles.head}>
          <p className={styles.eyebrow}>Our network</p>
          <h2 id="partners-title">Strategic <em>Partners</em></h2>
          <p className={styles.lead}>One point of contact, connected to banking, fintech and business setup names.</p>
        </div>

        <div className={styles.tabs}>
          {rings.map((g, i) => (
            <button key={g.label} data-ring-tab type="button" aria-pressed={active === i} onClick={() => setActive(active === i ? null : i)}>
              {g.label}
            </button>
          ))}
        </div>

        <div className={styles.wrap}>
          <div className={styles.stage}>
            <div className={styles.core}><img src="/images/logo.png" alt="Rahmos" /></div>

            {rings.map((g, i) => (
              <div
                key={g.label}
                className={`${styles.ring} ${active !== null && active !== i ? styles.dim : ""} ${active === i ? styles.on : ""}`}
                style={{ "--r": `${g.r}cqw`, "--t": `${g.t}s`, "--dir": i % 2 ? "reverse" : "normal" } as CSSProperties}
              >
                <span className={styles.track} aria-hidden="true" />
                <ul aria-label={g.label}>
                  {g.files.map((f, n) => (
                    <li key={f} style={{ "--a": `${(360 / g.files.length) * n + i * 25}deg` } as CSSProperties}>
                      <div><img src={`/images/partners/${f}.png`} alt={nameOf(f)} loading="lazy" style={{ scale: size[f] ?? 1 }} /></div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}