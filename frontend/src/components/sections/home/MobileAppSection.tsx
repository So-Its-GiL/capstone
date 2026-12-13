import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { DownloadIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/data/site";

import styles from "./MobileAppSection.module.css";

/** "Old train Mobile" — same layout as before: photo on the left, white curve with the phones on the right. */
export function MobileAppSection() {
  return (
    <section className={styles.section} aria-labelledby="mobile-title">
      <Image
        src="/images/oldtrain-mobile-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className={styles.bg}
        aria-hidden
      />
      <div className={styles.shade} aria-hidden />
      <div className={styles.curve} aria-hidden />

      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.copy}>
          <p className={styles.eyebrow}>VirtuAlare app</p>
          <h2 id="mobile-title" className={styles.title}>
            Old train Mobile
          </h2>
          <p className={styles.text}>
            Use it anytime, anywhere with your favorite app and explore the history of the San Fernando Train Station.
          </p>
          <Button href={SITE.appDownloadUrl} size="lg" external>
            <DownloadIcon /> Download
          </Button>
        </Reveal>

        <Reveal className={styles.phones} variant="zoom" delay={120}>
          <Image
            src="/images/apk.webp"
            alt="Old Train mobile app screens on two phones"
            width={1080}
            height={1080}
            sizes="(max-width: 820px) 90vw, 46vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
