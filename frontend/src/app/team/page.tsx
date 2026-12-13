import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import { TeamSection } from "@/components/sections/team/TeamSection";

export const metadata: Metadata = pageMeta(
  "Developers",
  "Meet the students behind the Old Train Museum website and the VirtuAlare AR mobile app.",
  "/team/",
);

export default function TeamPage() {
  return <TeamSection />;
}
