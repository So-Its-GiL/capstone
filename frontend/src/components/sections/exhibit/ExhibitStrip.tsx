import Image from "next/image";

import { EXHIBIT_STRIP } from "@/data/exhibit";

import styles from "./ExhibitStrip.module.css";

export function ExhibitStrip() {
  return (
    <section className={styles.section} aria-labelledby="exhibit-title">
      <div className="container">
        <div className={styles.head}>
          <p className={styles.eyebrow}>Gallery</p>
          <h1 id="exhibit-title" className={styles.title}>
            Museum <span className="accent">Exhibit</span>
          </h1>
          <p className={styles.sub}>Photos, paintings and memorabilia displayed at the San Fernando Train Station.</p>
        </div>
        <div className={styles.strip}>
          {EXHIBIT_STRIP.map((src, i) => (
            <div key={src} className={styles.panel} style={{ animationDelay: `${i * 90}ms` }}>
              <Image src={src} alt="" fill sizes="(max-width: 720px) 40vw, 20vw" className={styles.img} priority={i < 3} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
