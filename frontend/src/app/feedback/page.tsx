import type { Metadata } from "next";

import { FeedbackSection } from "@/components/feedback/FeedbackSection";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = { title: "Feedback" };

export default function FeedbackPage() {
  return (
    <>
      <PageHero
        eyebrow="Feedback"
        title={
          <>
            We&apos;d love to <span className="accent">hear from you</span>
          </>
        }
        subtitle="Rate your experience, leave a comment and see what other visitors are saying."
        image="/images/frontbg.webp"
        accent="red"
        compact
      />
      <FeedbackSection />
    </>
  );
}
