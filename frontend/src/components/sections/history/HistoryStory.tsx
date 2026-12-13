import Image from "next/image";

import { Reveal } from "@/components/ui/Reveal";
import { HISTORY_PARAGRAPHS, HISTORY_TITLE } from "@/data/history";

import styles from "./HistoryStory.module.css";

/** The original history text, on the same dark station background as before. */
export function HistoryStory() {
  const [first, ...rest] = HISTORY_PARAGRAPHS;
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <Reveal variant="zoom" className={styles.thumb}>
          <Image src="/images/oldtrain.webp" alt="The old San Fernando train station" width={1200} height={800} sizes="(max-width: 760px) 100vw, 440px" />
        </Reveal>
        <Reveal>
          <h2 className={styles.title}>{HISTORY_TITLE}</h2>
          <p>{first}</p>
        </Reveal>
        {rest.map((p) => (
          <Reveal key={p.slice(0, 24)}>
            <p>{p}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
