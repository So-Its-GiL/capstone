import type { Metadata } from "next";

import { FeedbackSection } from "@/components/feedback/FeedbackSection";

export const metadata: Metadata = { title: "Feedback" };

export default function FeedbackPage() {
  return <FeedbackSection />;
}
