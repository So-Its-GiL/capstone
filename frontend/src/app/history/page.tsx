import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import { HistoryParallax } from "@/components/sections/history/HistoryParallax";
import { HistoryStory } from "@/components/sections/history/HistoryStory";

export const metadata: Metadata = pageMeta(
  "History",
  "The story of the San Fernando Train Station in Pampanga — from its opening on February 23, 1892 to the Bataan Death March and its restoration as a museum.",
  "/history/",
);

export default function HistoryPage() {
  return (
    <>
      <HistoryParallax />
      <HistoryStory />
    </>
  );
}
