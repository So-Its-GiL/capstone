import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import { QuizIntro } from "@/components/sections/quiz/QuizIntro";

export const metadata: Metadata = pageMeta(
  "Quiz",
  "Test your knowledge of the San Fernando Train Station with a 9-question history quiz — about 3 minutes, multiple choice.",
  "/quiz/",
);

export default function QuizPage() {
  return <QuizIntro />;
}
