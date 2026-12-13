"use client";

import { useEffect, useState } from "react";

/**
 * Returns whether the header should be hidden: hidden while scrolling down,
 * shown again as soon as the user scrolls up (or is near the top).
 */
export function useHideOnScroll({ threshold = 8, topOffset = 80 } = {}) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      setScrolled(y > 24);
      if (y < topOffset) setHidden(false);
      else if (Math.abs(delta) > threshold) {
        setHidden(delta > 0);
        lastY = y;
      }
      if (y < topOffset) lastY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold, topOffset]);

  return { hidden, scrolled };
}
