"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./CountryCode.module.css";

const countries = [
  { iso: "ae", name: "UAE", code: "+971" },
  { iso: "sa", name: "Saudi Arabia", code: "+966" },
  { iso: "qa", name: "Qatar", code: "+974" },
  { iso: "kw", name: "Kuwait", code: "+965" },
  { iso: "bh", name: "Bahrain", code: "+973" },
  { iso: "om", name: "Oman", code: "+968" },
  { iso: "gb", name: "United Kingdom", code: "+44" },
  { iso: "us", name: "United States", code: "+1" },
  { iso: "ca", name: "Canada", code: "+1" },
  { iso: "in", name: "India", code: "+91" },
  { iso: "pk", name: "Pakistan", code: "+92" },
  { iso: "bd", name: "Bangladesh", code: "+880" },
  { iso: "lk", name: "Sri Lanka", code: "+94" },
  { iso: "ph", name: "Philippines", code: "+63" },
  { iso: "eg", name: "Egypt", code: "+20" },
  { iso: "jo", name: "Jordan", code: "+962" },
  { iso: "lb", name: "Lebanon", code: "+961" },
  { iso: "sg", name: "Singapore", code: "+65" },
  { iso: "hk", name: "Hong Kong", code: "+852" },
  { iso: "cn", name: "China", code: "+86" },
  { iso: "my", name: "Malaysia", code: "+60" },
  { iso: "ch", name: "Switzerland", code: "+41" },
  { iso: "cy", name: "Cyprus", code: "+357" },
  { iso: "mt", name: "Malta", code: "+356" },
  { iso: "mu", name: "Mauritius", code: "+230" },
  { iso: "sc", name: "Seychelles", code: "+248" },
  { iso: "ky", name: "Cayman Islands", code: "+1345" },
  { iso: "vg", name: "British Virgin Islands", code: "+1284" },
  { iso: "bs", name: "Bahamas", code: "+1242" },
  { iso: "pa", name: "Panama", code: "+507" },
  { iso: "mh", name: "Marshall Islands", code: "+692" },
  { iso: "kn", name: "St Kitts & Nevis", code: "+1869" },
  { iso: "bz", name: "Belize", code: "+501" },
];

export function CountryCode({ name = "country_code" }: { name?: string }) {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(countries[0]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const away = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
  }, []);

  return (
    <div className={styles.wrap} ref={ref}>
      <input type="hidden" name={name} value={picked.code} />
      <button
        type="button"
        className={styles.btn}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Country code, ${picked.name} ${picked.code}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={`fi fi-${picked.iso} ${styles.flag}`} />
        {picked.code}
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
        </svg>
      </button>

      {open && (
        <ul className={styles.list} role="listbox">
          {countries.map((c) => (
            <li key={c.iso} role="option" aria-selected={c.iso === picked.iso}>
              <button
                type="button"
                className={styles.opt}
                onClick={() => { setPicked(c); setOpen(false); }}
              >
                <span className={`fi fi-${c.iso} ${styles.flag}`} />
                <span className={styles.nm}>{c.name}</span>
                <span className={styles.cd}>{c.code}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}