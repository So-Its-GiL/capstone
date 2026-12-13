import { CountUp } from "@/components/ui/CountUp";
import { ArIcon, DownloadIcon, QrIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

import { CATEGORIES, MODELS } from "@/data/models";

import { BlueprintLoco } from "./ExploreIllustrations";
import styles from "./HowItWorksSection.module.css";

const STEPS = [
  {
    icon: DownloadIcon,
    title: "Download the app",
    text: "Install the free Old Train Mobile APK on your Android phone — no sign-up needed.",
  },
  {
    icon: QrIcon,
    title: "Scan the QR code",
    text: "Point your camera at the QR code beside any artifact, diorama or painting in the museum.",
  },
  {
    icon: ArIcon,
    title: "View it in AR",
    text: "Place the 3D model in your room, walk around it and read its story up close.",
  },
] as const;

const STATS = [
  { value: MODELS.length, suffix: "+", label: "3D models" },
  { value: CATEGORIES.length, suffix: "", label: "Categories" },
  { value: 100, suffix: "%", label: "Free to use" },
] as const;

export function HowItWorksSection() {
  return (
    <section className={styles.section} aria-labelledby="how-title">
      <BlueprintLoco className={styles.blueprint} aria-hidden />
      <div className="container">
        <Reveal className={styles.head}>
          <p className={styles.eyebrow}>How it works</p>
          <h2 id="how-title" className={styles.title}>
            From the station to your <span className="accent">screen</span> in three steps
          </h2>
        </Reveal>

        <ol className={styles.steps}>
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} className={styles.step} delay={i * 120}>
              <span className={styles.num} aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={styles.badge} aria-hidden>
                <Icon />
              </span>
              <h3 className={styles.stepTitle}>{title}</h3>
              <p className={styles.stepText}>{text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className={styles.stats} delay={200}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.stat}>
              <strong>
                <CountUp to={s.value} suffix={s.suffix} />
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
