"use client";

import { useState } from "react";

import { StarIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

import styles from "./StarRating.module.css";

const LABELS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

type Props = { value: number; onChange?: (v: number) => void; size?: number; readOnly?: boolean };

export function StarRating({ value, onChange, size = 28, readOnly }: Props) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  if (readOnly) {
    return (
      <span className={styles.readonly} aria-label={`${value} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <StarIcon
            key={n}
            width={size}
            height={size}
            filled={n <= Math.round(value)}
            className={cn(n <= Math.round(value) && styles.on)}
          />
        ))}
      </span>
    );
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.stars} role="radiogroup" aria-label="Rating" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            className={cn(styles.star, n <= shown && styles.on)}
            onMouseEnter={() => setHover(n)}
            onFocus={() => setHover(n)}
            onBlur={() => setHover(0)}
            onClick={() => onChange?.(n)}
          >
            <StarIcon width={size} height={size} filled={n <= shown} />
          </button>
        ))}
      </div>
      <span className={styles.label}>{LABELS[shown] || "Tap to rate"}</span>
    </div>
  );
}
