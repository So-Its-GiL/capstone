import Link from "next/link";
import type { ComponentType, SVGProps } from "react";

import { ArIcon, ArrowRightIcon, CubeIcon, InfoIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

import { ArPhoneArt, BlueprintLoco, BlueprintStation, LocomotiveArt, TicketsArt } from "./ExploreIllustrations";
import styles from "./ExploreSection.module.css";

type Item = {
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  art: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
  featured?: boolean;
};

const ITEMS: Item[] = [
  {
    href: "/models/artifacts",
    icon: CubeIcon,
    art: LocomotiveArt,
    title: "3D Models",
    text: "Rotate, zoom and inspect artifacts, dioramas and paintings right in your browser.",
  },
  {
    href: "/models/artifacts",
    icon: ArIcon,
    art: ArPhoneArt,
    title: "Augmented Reality",
    text: "Tap “View in AR” on your phone to place a museum piece in your own room.",
    featured: true,
  },
  {
    href: "/quiz",
    icon: InfoIcon,
    art: TicketsArt,
    title: "History & Quiz",
    text: "Learn the story of the station since 1892, then test yourself with the quiz.",
  },
];

export function ExploreSection() {
  return (
    <section className={styles.section} aria-labelledby="explore-title">
      <BlueprintStation className={styles.bpLeft} />
      <BlueprintLoco className={styles.bpRight} />

      <div className="container">
        <Reveal className={styles.head}>
          <p className={styles.eyebrow}>Explore the museum</p>
          <h2 id="explore-title" className={styles.title}>
            History you can <span className="accent">hold in your hand</span>
          </h2>
        </Reveal>
        <div className={styles.grid}>
          {ITEMS.map(({ href, icon: Icon, art: Art, title, text, featured }, i) => (
            <Reveal key={title} delay={i * 90}>
              <Link href={href} className={cn(styles.card, featured && styles.featured)}>
                <span className={styles.icon}>
                  <Icon width={20} height={20} />
                </span>
                <Art className={styles.art} />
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
