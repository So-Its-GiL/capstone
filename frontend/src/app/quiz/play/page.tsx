import type { Metadata } from "next";

import { QuizGame } from "@/components/sections/quiz/QuizGame";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = { title: "Take the quiz" };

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
