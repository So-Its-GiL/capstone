import type { Metadata } from "next";

import { HistoryParallax } from "@/components/sections/history/HistoryParallax";
import { HistoryStory } from "@/components/sections/history/HistoryStory";

export const metadata: Metadata = { title: "History" };

export default function HistoryPage() {
  return (
    <>
      <HistoryParallax />
      <HistoryStory />
    </>
  );
}
