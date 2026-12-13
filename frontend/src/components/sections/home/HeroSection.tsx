"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { preload } from "react-dom";

import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

import { HeroActions } from "./HeroActions";
import { HeroDashboard } from "./HeroDashboard";
import styles from "./HeroSection.module.css";

type Slide = { id: string; align?: "left" | "center"; content: ReactNode };

const SLIDES: Slide[] = [
  {
    id: "intro",
    align: "left",
    content: (
      <div className={styles.introText}>
        <p className={styles.eyebrow}>Old Train Station Museum</p>
          <h1 className={styles.title}>
            San <span className="accent">Fernando</span>
          </h1>
          <p className={styles.lead}>
            Find all kinds of 3D models from the old train station of San Fernando, Pampanga — built for 3D and
            Augmented Reality. Download the VirtuAlare app, scan QR codes to share with your friends, and explore the
            history!
          </p>
        <HeroActions />
      </div>
    ),
  },
  {
    id: "since",
    content: (
      <>
        <p className={styles.eyebrow}>Since February 23, 1892</p>
        <h2 className={styles.title}>
          A silent <span className="accent">witness</span>
        </h2>
        <p className={styles.lead}>
          The San Fernando Train Station saw every turning point of the town&apos;s history — from its inauguration in
          1892 up to the infamous Bataan Death March.
        </p>
        <Button href="/history" size="lg" variant="ghost">
          Read the history <ArrowRightIcon />
        </Button>
      </>
    ),
  },
  {
    id: "ar",
    align: "left",
    content: (
      <div className={styles.intro}>
        <div className={styles.introText}>
          <p className={styles.eyebrow}>3D &amp; Augmented Reality</p>
          <h2 className={styles.title}>
            History in <span className="accent">your room</span>
          </h2>
          <p className={styles.lead}>
            Rotate and zoom museum artifacts, dioramas and paintings in 3D — then tap “View in AR” on your phone to
            place them right in front of you.
          </p>
          <Button href="/models/diorama" size="lg">
            Explore 3D models <ArrowRightIcon />
          </Button>
        </div>
        <HeroDashboard />
      </div>
    ),
  },
  {
    id: "tour",
    content: (
      <>
        <p className={styles.eyebrow}>San Fernando Train Station</p>
        <h2 className={styles.title}>
          <span className="accent">FREE</span> tour guiding
        </h2>
        <ul className={styles.facts}>
          <li>
            <span>Days</span>Tuesday – Sunday
          </li>
          <li>
            <span>Hours</span>8:00 AM – 5:00 PM
          </li>
          <li>
            <span>Fee</span>Free
          </li>
        </ul>
      </>
    ),
  },
];

/**
 * Sticky hero: the background stays fixed while the visitor scrolls,
 * and the text changes one "slide" at a time like a presentation.
 */
export function HeroSection() {
  // The poster is the first thing painted behind the hero text: fetch it early.
  preload("/images/hero-poster.webp", { as: "image", fetchPriority: "high" });
  const trackRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const scrollable = track.offsetHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(Math.max(-rect.top / scrollable, 0), 0.999) : 0;
      setActive(Math.floor(progress * SLIDES.length));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const scrollable = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: track.offsetTop + (scrollable * (i + 0.5)) / SLIDES.length, behavior: "smooth" });
  };

  return (
    <section
      ref={trackRef}
      className={styles.track}
      style={{ height: `${SLIDES.length * 100}svh` }}
      aria-label="Introduction"
    >
      <div className={styles.stage}>
        <video
          className={styles.video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-poster.webp"
          aria-hidden
        >
          <source src="/media/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className={styles.shade} aria-hidden />

        <div className={cn("container", styles.slides)}>
          {SLIDES.map((slide, i) => (
            <div
              key={slide.id}
              className={cn(styles.slide, slide.align === "left" && styles.left, i === active && styles.current, i < active && styles.past)}
              aria-hidden={i !== active}
              inert={i !== active}
            >
              {slide.content}
            </div>
          ))}
        </div>

        <nav className={styles.dots} aria-label="Hero slides">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              className={cn(styles.dot, i === active && styles.dotActive)}
              aria-label={`Slide ${i + 1}`}
              aria-current={i === active}
              onClick={() => goTo(i)}
            />
          ))}
        </nav>

        <div className={cn(styles.scrollHint, active > 0 && styles.hintHidden)} aria-hidden>
          <span />
          Scroll
        </div>
      </div>
    </section>
  );
}
