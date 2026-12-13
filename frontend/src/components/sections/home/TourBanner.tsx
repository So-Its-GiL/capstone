import { Reveal } from "@/components/ui/Reveal";

import styles from "./TourBanner.module.css";

export function TourBanner() {
  return (
    <div className={`container ${styles.wrap}`}>
      <Reveal className={styles.banner}>
        <h2 className={styles.title}>
          San Fernando <span className="accent">Train Station</span>
        </h2>
        <p className={styles.text}>
          is now offering <strong>FREE tour guiding services</strong>
        </p>
        <ul className={styles.meta}>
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
      </Reveal>
    </div>
  );
}
