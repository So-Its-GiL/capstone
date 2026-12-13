"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import styles from "./HistoryParallax.module.css";

const LAYERS = [
  { src: "/images/history/smap.webp", speed: -2, axis: "x" },
  { src: "/images/history/right.webp", speed: -1, axis: "x" },
  { src: "/images/history/left.webp", speed: 1, axis: "x" },
  { src: "/images/history/katipunero.webp", speed: 1.5, axis: "y" },
] as const;

/** Layered parallax banner from the original History page. */
export function HistoryParallax() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-speed]"));
    let frame = 0;
    const update = () => {
      const y = Math.min(window.scrollY, el.offsetHeight);
      for (const layer of layers) {
        const speed = Number(layer.dataset.speed) * 0.25;
        layer.style.transform =
          layer.dataset.axis === "y" ? `translate3d(0, ${y * speed}px, 0)` : `translate3d(${y * speed}px, 0, 0)`;
      }
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={root} className={styles.hero} aria-labelledby="history-title">
      {LAYERS.map((l, i) => (
        <div key={l.src} className={styles.layer} data-speed={l.speed} data-axis={l.axis}>
          <Image src={l.src} alt="" fill sizes="100vw" priority={i < 2} className={styles.img} />
        </div>
      ))}
      <div className={styles.shade} aria-hidden />
      <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow}>Since 1754</p>
        <h1 id="history-title" className={styles.title}>
          History of <span className="accent">San Fernando</span>
        </h1>
      </div>
    </section>
  );
}
