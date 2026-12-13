import type { Metadata } from "next";

import { ExhibitGallery } from "@/components/sections/exhibit/ExhibitGallery";
import { ExhibitStrip } from "@/components/sections/exhibit/ExhibitStrip";

export const metadata: Metadata = { title: "Exhibit" };

export default function ExhibitPage() {
  return (
    <>
      <ExhibitStrip />
      <ExhibitGallery />
    </>
  );
}
