import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import { FeedbackSection } from "@/components/feedback/FeedbackSection";

export const metadata: Metadata = pageMeta(
  "Feedback",
  "Rate your visit to the Old Train Station Museum, leave a comment and read what other visitors are saying.",
  "/feedback/",
);

export default function FeedbackPage() {
  return <FeedbackSection />;
}
