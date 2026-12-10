"use client";

import { useEffect, useRef } from "react";
import type { CoverageIcon } from "@/content/coverage";
import styles from "./CoverageIcons.module.css";

type Props = { className?: string };

const file: Record<CoverageIcon, string> = {
  uae: "ae",
  saudi: "sa",
  qatar: "qa",
  kuwait: "kw",
  bahrain: "bh",
  oman: "om",
};

const SLICES = 64;     // more = smoother wave
const AMP = 0.035;     // wave height (fraction of flag height)
const SPEED = 2.6;     // wave speed
const WAVELEN = 0.24;  // ripple tightness
const PAD = 0.04;      // spare room so the wave isn't clipped

function Flag({ icon, className }: Props & { icon: CoverageIcon }) {
  const boxRef = useRef<HTMLSpanElement>(null);
  const cvRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const cv = cvRef.current;
    if (!box || !cv) return;
    const ctx = cv.getContext("2d");
    const off = document.createElement("canvas");
    const octx = off.getContext("2d");
    if (!ctx || !octx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = new Image();

    let W = 0, H = 0, FH = 0;
    let loaded = false;
    let raf = 0;

    const draw = (t: number) => {
      if (!loaded || !W) return;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.clearRect(0, 0, W, H);
      const pad = (H - FH) / 2;
      const sw = W / SLICES;
      for (let i = 0; i < SLICES; i++) {
        const grow = 0.15 + 0.85 * (i / (SLICES - 1)); // pole side stays calmer
        const phase = t * SPEED - i * WAVELEN;
        const dy = Math.sin(phase) * AMP * FH * grow;
        const x0 = Math.floor(i * sw);
        const x1 = i === SLICES - 1 ? W : Math.floor((i + 1) * sw) + 1; // 1px overlap = no gaps
        const w = x1 - x0;
        ctx.drawImage(off, x0, 0, w, FH, x0, pad + dy, w, FH);

        const s = Math.cos(phase) * grow * 0.16; // light and shade on the folds
        ctx.fillStyle = s > 0 ? `rgba(255,255,255,${s})` : `rgba(0,0,0,${-s})`;
        ctx.fillRect(x0, pad + dy, w, FH);
      }
    };

    const build = () => {
      // render at 2x-3x the screen size, the browser then downsamples it sharply
      const q = Math.min(Math.max(window.devicePixelRatio || 1, 4), 5);
      W = Math.round(box.clientWidth * q);
      H = Math.round(box.clientHeight * q);
      if (!W || !H) return;
      FH = Math.round(H / (1 + 2 * PAD));
      cv.width = W;
      cv.height = H;
      off.width = W;
      off.height = FH;
      if (loaded) {
        octx.imageSmoothingEnabled = true;
        octx.imageSmoothingQuality = "high";
        octx.drawImage(img, 0, 0, W, FH); // vector flag rasterised once at full resolution
      }
      draw(0);
    };

    const loop = (ms: number) => {
      draw(ms / 1000);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && !reduce) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    img.onload = () => {
      loaded = true;
      build();
    };
    img.src = `/images/flags/${file[icon]}.svg`;

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) start();
        else stop();
      },
      { threshold: 0.1 },
    );
    io.observe(box);

    const ro = new ResizeObserver(build);
    ro.observe(box);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
    };
  }, [icon]);

  return (
    <span ref={boxRef} className={[styles.flag, className].filter(Boolean).join(" ")} aria-hidden="true">
      <canvas ref={cvRef} className={styles.canvas} />
    </span>
  );
}

export const coverageIcons: Record<CoverageIcon, (p: Props) => React.JSX.Element> = {
  uae: (p) => <Flag icon="uae" {...p} />,
  saudi: (p) => <Flag icon="saudi" {...p} />,
  qatar: (p) => <Flag icon="qatar" {...p} />,
  kuwait: (p) => <Flag icon="kuwait" {...p} />,
  bahrain: (p) => <Flag icon="bahrain" {...p} />,
  oman: (p) => <Flag icon="oman" {...p} />,
};