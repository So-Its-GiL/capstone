import type { Metadata } from "next";

import { TeamSection } from "@/components/sections/team/TeamSection";

export const metadata: Metadata = { title: "Developers" };

export default function TeamPage() {
  return <TeamSection />;
}
