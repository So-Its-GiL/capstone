"use client";

import { useEffect, useRef } from "react";

import styles from "./HistoryParallax.module.css";

// Same layers and speeds as the original history.html parallax.
const LAYERS = [
  { src: "/images/history/smap.webp", speed: -2, axis: "x" },
  { src: "/images/history/right.webp", speed: -1, axis: "x" },
  { src: "/images/history/left.webp", speed: 1, axis: "x" },
  { src: "/images/history/katipunero.webp", speed: 2, axis: "y" },
] as const;

export function HistoryParallax() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-speed]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y > el.offsetHeight * 1.2) return; // off screen, skip work
      for (const layer of layers) {
        const d = y * Number(layer.dataset.speed);
        layer.style.transform = layer.dataset.axis === "y" ? `translate3d(0, ${d}px, 0)` : `translate3d(${d}px, 0, 0)`;
      }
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
    <section ref={root} className={styles.hero} aria-label="History of San Fernando">
      {LAYERS.map((l) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={l.src} src={l.src} alt="" className={styles.layer} fetchPriority="high" decoding="async" data-speed={l.speed} data-axis={l.axis} />
      ))}
      <h1 className="sr-only">History of San Fernando</h1>
    </section>
  );
}
