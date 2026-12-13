import Image from "next/image";

import { AndroidIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

import styles from "./AndroidOnlySection.module.css";

export function AndroidOnlySection() {
  return (
    <section className={styles.section} aria-labelledby="android-title">
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.phoneWrap} variant="zoom">
          <div className={styles.phone}>
            <span className={styles.notch} aria-hidden />
            <video
              className={styles.screen}
              src="/media/app-demo.mp4"
              poster="/images/app-demo-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              aria-label="Preview of the Old Train mobile app"
            />
          </div>
        </Reveal>

        <Reveal className={styles.copy} delay={120}>
          <h2 id="android-title" className={styles.title}>
            <span className="accent">Old</span> <span className={styles.soft}>train</span> mobile app
          </h2>
          <p className={styles.text}>
            Available for Android devices only — not intended for iOS. Install it to view every 3D artifact in
            Augmented Reality, even without opening the website.
          </p>
          <div className={styles.badge}>
            <AndroidIcon width={28} height={28} />
            <Image src="/images/android.webp" alt="Android" width={200} height={33} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
