import type { Metadata } from "next";

import { AndroidOnlySection } from "@/components/sections/home/AndroidOnlySection";
import { ExploreSection } from "@/components/sections/home/ExploreSection";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { HowItWorksSection } from "@/components/sections/home/HowItWorksSection";
import { MobileAppSection } from "@/components/sections/home/MobileAppSection";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta(SITE.name, SITE.description, "/"),
  title: { absolute: `${SITE.name} · San Fernando Train Station, Pampanga` },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["Museum", "TouristAttraction"],
  name: "Old Train Station Museum (San Fernando Train Station)",
  description: SITE.description,
  url: SITE.url,
  image: `${SITE.url}/images/og-image.jpg`,
  isAccessibleForFree: true,
  publicAccess: true,
  foundingDate: "1892-02-23",
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Fernando",
    addressRegion: "Pampanga",
    addressCountry: "PH",
  },
  geo: { "@type": "GeoCoordinates", latitude: 15.0269198, longitude: 120.6866521 },
  telephone: "+63459615684",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <HeroSection />
      <ExploreSection />
      <MobileAppSection />
      <HowItWorksSection />
      <AndroidOnlySection />
    </>
  );
}
