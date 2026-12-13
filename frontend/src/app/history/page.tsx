import type { Metadata } from "next";

import { HistoryChapters } from "@/components/sections/history/HistoryChapters";
import { HistoryParallax } from "@/components/sections/history/HistoryParallax";

export const metadata: Metadata = { title: "History" };

export default function HistoryPage() {
  return (
    <>
      <HistoryParallax />
      <HistoryChapters />
    </>
  );
}
