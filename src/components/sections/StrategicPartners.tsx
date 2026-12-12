"use client";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { partners } from "@/content/partners";
import styles from "./StrategicPartners.module.css";

export function StrategicPartners() {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"visible" | "armed" | "shown">("visible");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    setState("armed");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={styles.section} data-state={state} aria-labelledby="partners-title">
      <Container>
        <div className={styles.head}>
          <p className={styles.eyebrow}>Our network</p>
          <h2 id="partners-title">Strategic Partners</h2>
          <span className={styles.rule} aria-hidden="true" />
          <p className={styles.lead}>
            Trusted names in banking, fintech and business setup that we work alongside.
          </p>
        </div>

        <ul className={styles.grid}>
          {partners.map((p, i) => (
            <li key={p.file} className={styles.item} style={{ ["--i" as string]: i }}>
              <div className={styles.card}>
                <img
                  className={styles.logo}
                  src={`/images/partners/${p.file}.png`}
                  alt={p.name}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}