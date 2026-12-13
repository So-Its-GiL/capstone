import type { Metadata } from "next";

import { QuizIntro } from "@/components/sections/quiz/QuizIntro";

export const metadata: Metadata = { title: "Quiz" };

export default function QuizPage() {
  return <QuizIntro />;
}
