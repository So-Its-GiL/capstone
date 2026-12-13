import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import { QuizGame } from "@/components/sections/quiz/QuizGame";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = pageMeta(
  "Take the quiz",
  "Answer 9 multiple-choice questions about the history of the San Fernando Train Station museum.",
  "/quiz/play/",
);

export default function QuizPlayPage() {
  return (
    <>
      <PageHero
        eyebrow="Old Train Quiz"
        title={
          <>
            How well do you know <span className="accent">the station?</span>
          </>
        }
        image="/images/quiz-bg.webp"
        compact
      />
      <section style={{ padding: "0 var(--gutter) var(--section-y)", marginTop: "-24px", position: "relative" }}>
        <QuizGame />
      </section>
    </>
  );
}
