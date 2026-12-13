import { AndroidOnlySection } from "@/components/sections/home/AndroidOnlySection";
import { ExploreSection } from "@/components/sections/home/ExploreSection";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { HowItWorksSection } from "@/components/sections/home/HowItWorksSection";
import { MobileAppSection } from "@/components/sections/home/MobileAppSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ExploreSection />
      <MobileAppSection />
      <HowItWorksSection />
      <AndroidOnlySection />
    </>
  );
}
