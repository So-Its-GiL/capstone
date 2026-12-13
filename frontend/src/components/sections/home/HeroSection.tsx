import { HeroActions } from "./HeroActions";
import styles from "./HeroSection.module.css";
import { TourBanner } from "./TourBanner";

export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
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

      <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow}>Old Train Station Museum</p>
        <h1 id="hero-title" className={styles.title}>
          San <span className="accent">Fernando</span>
        </h1>
        <p className={styles.lead}>
          Find all kinds of 3D models from the old train station of San Fernando, Pampanga — built for 3D and
          Augmented Reality. Download the VirtuAlare app for a better experience, scan QR codes to share with your
          friends, and explore the history!
        </p>
        <HeroActions />
      </div>

      <TourBanner />
    </section>
  );
}
