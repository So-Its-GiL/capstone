import Image from "next/image";

import { BlueprintStation } from "@/components/sections/home/ExploreIllustrations";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, CubeIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { QUIZ } from "@/data/quiz";

import styles from "./QuizIntro.module.css";

const ChatIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M4 5h16v11H9l-5 4z" />
  </svg>
);
const ListIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
    <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />
  </svg>
);
const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export function QuizIntro() {
  return (
    <section className={styles.section} aria-labelledby="quiz-title">
      <div className={styles.split}>
        <div className={styles.photo}>
          <Image src="/images/quiz-bg.webp" alt="Quill pen, ink bottle and old scroll on a wooden desk" fill priority sizes="(max-width: 900px) 100vw, 50vw" />
        </div>

        <div className={styles.panel}>
          <BlueprintStation className={styles.blueprint} />
          <Reveal className={styles.content}>
            <span className={styles.pill}>Museum trivia &amp; history</span>
            <h1 id="quiz-title" className={styles.title}>
              Old Train <span className={styles.red}>QUIZ</span>
              <CubeIcon width="0.85em" height="0.85em" strokeWidth={1.5} className={styles.red} />
            </h1>
            <span className={styles.rule} aria-hidden />
            <blockquote className={styles.quote}>
              <p className={styles.big}>
                There is <span className={styles.red}>no cramming for a test of character.</span>
              </p>
              <p className={styles.small}>It always comes as a pop quiz.</p>
              <cite>— Andy Stanley</cite>
            </blockquote>
            <ul className={styles.chips}>
              <li>
                <ChatIcon /> {QUIZ.length} Questions
              </li>
              <li>
                <ListIcon /> Multiple Choice
              </li>
              <li>
                <ClockIcon /> ~3 Minutes
              </li>
            </ul>
            <Button href="/quiz/play" size="lg">
              Take quiz <ArrowRightIcon />
            </Button>
            <p className={styles.note}>Test your knowledge of San Fernando station history. Good luck!</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
