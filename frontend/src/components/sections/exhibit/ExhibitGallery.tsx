"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "@/components/ui/Icons";
import { EXHIBIT_IMAGES } from "@/data/exhibit";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

import styles from "./ExhibitGallery.module.css";

export function ExhibitGallery() {
  const [index, setIndex] = useState<number | null>(null);
  const total = EXHIBIT_IMAGES.length;
  useLockBodyScroll(index !== null);

  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + total) % total)), [total]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const active = index === null ? null : EXHIBIT_IMAGES[index];

  return (
    <section className={styles.section}>
      <div className={`container ${styles.masonry}`}>
        {EXHIBIT_IMAGES.map((img, i) => (
          <button key={img.src} type="button" className={styles.item} onClick={() => setIndex(i)} aria-label={`Open ${img.alt}`}>
            <Image
              src={img.thumb}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="(max-width: 600px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={styles.img}
              loading={i < 6 ? "eager" : "lazy"}
            />
          </button>
        ))}
      </div>

      {active && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={active.alt} onClick={() => setIndex(null)}>
          <button type="button" className={`${styles.nav} ${styles.close}`} onClick={() => setIndex(null)} aria-label="Close">
            <CloseIcon />
          </button>
          <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={(e) => (e.stopPropagation(), step(-1))} aria-label="Previous">
            <ChevronLeftIcon />
          </button>
          <Image
            key={active.src}
            src={active.src}
            alt={active.alt}
            width={active.width}
            height={active.height}
            sizes="90vw"
            className={styles.full}
            onClick={(e) => e.stopPropagation()}
          />
          <button type="button" className={`${styles.nav} ${styles.next}`} onClick={(e) => (e.stopPropagation(), step(1))} aria-label="Next">
            <ChevronRightIcon />
          </button>
          <p className={styles.counter}>
            {(index ?? 0) + 1} / {total}
          </p>
        </div>
      )}
    </section>
  );
}
