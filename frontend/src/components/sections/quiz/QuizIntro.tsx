import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, CubeIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { QUIZ } from "@/data/quiz";

import styles from "./QuizIntro.module.css";

export function QuizIntro() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="quiz-title">
        <h1 id="quiz-title" className={styles.title}>
          Old Train QUIZ <CubeIcon width="1em" height="1em" strokeWidth={1.6} />
        </h1>
        <svg className={styles.curve} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
          <path d="M0,120 C320,10 720,0 1440,0 L1440,120 Z" />
        </svg>
      </section>

      <section className={styles.quote}>
        <Reveal className="container">
          <blockquote className={styles.block}>
            <p className={styles.big}>
              There is <span className="accent">no cramming for a test of character.</span>
            </p>
            <p className={styles.small}>It always comes as a pop quiz.</p>
            <cite>— Andy Stanley</cite>
          </blockquote>
          <div className={styles.meta}>
            <span>{QUIZ.length} questions</span>
            <span>Multiple choice</span>
            <span>~3 minutes</span>
          </div>
          <Button href="/quiz/play" variant="dark" size="lg">
            Take quiz <ArrowRightIcon />
          </Button>
        </Reveal>
      </section>
    </>
  );
}
