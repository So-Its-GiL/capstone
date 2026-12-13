import type { RatingSummary as Summary } from "@/lib/feedbackApi";

import styles from "./RatingSummary.module.css";
import { StarRating } from "./StarRating";

export function RatingSummary({ summary }: { summary: Summary | null }) {
  const total = summary?.total ?? 0;
  return (
    <div className={styles.card}>
      <div className={styles.score}>
        <strong>{summary ? summary.average.toFixed(1) : "–"}</strong>
        <StarRating value={summary?.average ?? 0} readOnly size={16} />
        <small>Based on visitor reviews</small>
      </div>
      <ul className={styles.bars}>
        {[5, 4, 3, 2, 1].map((star) => {
          const count = summary?.distribution[String(star)] ?? 0;
          const pct = total ? Math.round((count / total) * 100) : 0;
          return (
            <li key={star}>
              <span className={styles.star}>{star} ★</span>
              <span className={styles.track}>
                <span style={{ width: `${pct}%` }} />
              </span>
              <span className={styles.num}>{pct}%</span>
            </li>
          );
        })}
      </ul>
      <div className={styles.stats}>
        <div>
          <strong>{total.toLocaleString()}</strong>
          <small>Total Reviews</small>
        </div>
        <div>
          <strong>{summary?.recommend ?? 0}%</strong>
          <small>Recommendation</small>
        </div>
      </div>
    </div>
  );
}
