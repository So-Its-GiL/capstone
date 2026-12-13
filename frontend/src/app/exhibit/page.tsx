import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import { ExhibitGallery } from "@/components/sections/exhibit/ExhibitGallery";
import { ExhibitStrip } from "@/components/sections/exhibit/ExhibitStrip";

export const metadata: Metadata = pageMeta(
  "Exhibit",
  "Photo gallery of the exhibits inside the Old Train Station Museum in San Fernando, Pampanga.",
  "/exhibit/",
);

export default function ExhibitPage() {
  return (
    <>
      <ExhibitStrip />
      <ExhibitGallery />
    </>
  );
}
