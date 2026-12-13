import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { HISTORY_CHAPTERS } from "@/data/history";

import styles from "./HistoryChapters.module.css";

export function HistoryChapters() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.list}`}>
        {HISTORY_CHAPTERS.map((ch, i) => (
          <article key={ch.title} className={styles.chapter} data-flip={i % 2 === 1}>
            <Reveal className={styles.media} variant="zoom">
              <Image src={ch.image} alt={ch.imageAlt} fill sizes="(max-width: 820px) 100vw, 45vw" className={styles.img} />
            </Reveal>
            <Reveal className={styles.text} delay={100}>
              <p className={styles.year}>{ch.year}</p>
              <h2 className={styles.title}>{ch.title}</h2>
              <p>{ch.body}</p>
            </Reveal>
          </article>
        ))}

        <Reveal className={styles.cta}>
          <h2>Think you know the station?</h2>
          <p>Take the 9-question Old Train quiz and see how much you remember.</p>
          <Button href="/quiz/play" variant="primary">
            Take the quiz <ArrowRightIcon />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
