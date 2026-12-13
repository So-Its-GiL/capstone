"use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, CheckIcon, CloseIcon } from "@/components/ui/Icons";
import { QUIZ } from "@/data/quiz";
import { cn } from "@/lib/cn";

import styles from "./QuizGame.module.css";

const LETTERS = ["A", "B", "C", "D"];

export function QuizGame() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const finished = answers.length === QUIZ.length;
  const q = QUIZ[current];
  const locked = selected !== null;

  const choose = (i: number) => {
    if (locked) return;
    setSelected(i);
  };
  const next = () => {
    if (selected === null) return;
    setAnswers((a) => [...a, selected]);
    setSelected(null);
    if (current < QUIZ.length - 1) setCurrent((c) => c + 1);
  };
  const restart = () => {
    setAnswers([]);
    setCurrent(0);
    setSelected(null);
  };

  if (finished) {
    const score = answers.filter((a, i) => a === QUIZ[i].answer).length;
    const pct = Math.round((score / QUIZ.length) * 100);
    const message = score === QUIZ.length ? "Perfect! Great job!" : score >= QUIZ.length / 2 ? "Nice — that's pretty good!" : "Keep exploring the history and try again!";
    return (
      <div className={styles.card}>
        <div className={styles.result}>
          <div className={styles.ring} style={{ ["--pct" as string]: `${pct}%` }}>
            <span>
              {score}/{QUIZ.length}
            </span>
          </div>
          <h2>{message}</h2>
          <p>You answered {score} out of {QUIZ.length} questions correctly.</p>
        </div>
        <ol className={styles.review}>
          {QUIZ.map((item, i) => {
            const ok = answers[i] === item.answer;
            return (
              <li key={item.question} className={ok ? styles.ok : styles.bad}>
                <span className={styles.mark}>{ok ? <CheckIcon width={14} /> : <CloseIcon width={14} />}</span>
                <div>
                  <p>{item.question}</p>
                  <small>
                    {ok ? "Correct: " : `Your answer: ${item.choices[answers[i]]} · Correct: `}
                    <strong>{item.choices[item.answer]}</strong>
                  </small>
                </div>
              </li>
            );
          })}
        </ol>
        <div className={styles.footer}>
          <Button onClick={restart}>Play again</Button>
          <Button href="/history" variant="light">
            Read the history
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.step}>
          Question {current + 1} <span>/ {QUIZ.length}</span>
        </span>
        <div className={styles.bar} aria-hidden>
          <span style={{ width: `${(current / QUIZ.length) * 100}%` }} />
        </div>
      </div>

      <h2 className={styles.question}>{q.question}</h2>

      <ul className={styles.choices} role="radiogroup" aria-label="Choices">
        {q.choices.map((choice, i) => {
          const state = !locked ? "" : i === q.answer ? styles.correct : i === selected ? styles.wrong : styles.dim;
          return (
            <li key={choice}>
              <button
                type="button"
                role="radio"
                aria-checked={selected === i}
                className={cn(styles.choice, state)}
                onClick={() => choose(i)}
                disabled={locked && i !== selected && i !== q.answer}
              >
                <span className={styles.letter}>{LETTERS[i]}</span>
                {choice}
              </button>
            </li>
          );
        })}
      </ul>

      <div className={styles.footer}>
        <p className={styles.feedback} aria-live="polite">
          {locked && (selected === q.answer ? "Tama! ✅" : `Mali — ang sagot ay “${q.choices[q.answer]}”.`)}
        </p>
        <Button onClick={next} disabled={!locked} variant="dark">
          {current === QUIZ.length - 1 ? "See results" : "Next"} <ArrowRightIcon />
        </Button>
      </div>
    </div>
  );
}
