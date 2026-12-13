import Link from "next/link";

import { ArIcon, ArrowRightIcon, CubeIcon, InfoIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

import styles from "./ExploreSection.module.css";

const ITEMS = [
  {
    href: "/models/artifacts",
    icon: CubeIcon,
    title: "3D Models",
    text: "Rotate, zoom and inspect artifacts, dioramas and paintings right in your browser.",
  },
  {
    href: "/models/artifacts",
    icon: ArIcon,
    title: "Augmented Reality",
    text: "Tap “View in AR” on your phone to place a museum piece in your own room.",
  },
  {
    href: "/history",
    icon: InfoIcon,
    title: "History & Quiz",
    text: "Learn the story of the station since 1892, then test yourself with the quiz.",
  },
];

export function ExploreSection() {
  return (
    <section className={styles.section} aria-labelledby="explore-title">
      <div className="container">
        <Reveal className={styles.head}>
          <p className={styles.eyebrow}>Explore the museum</p>
          <h2 id="explore-title" className={styles.title}>
            History you can <span className="accent">hold in your hand</span>
          </h2>
        </Reveal>
        <div className={styles.grid}>
          {ITEMS.map(({ href, icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 90}>
              <Link href={href} className={styles.card}>
                <span className={styles.icon}>
                  <Icon width={24} height={24} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className={styles.more}>
                  Open <ArrowRightIcon width={16} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
