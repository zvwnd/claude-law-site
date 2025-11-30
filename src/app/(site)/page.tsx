import { Hero } from "@/components/sections/hero";
import { StatsStrip } from "@/components/sections/stats-strip";
import { PracticeAreas } from "@/components/sections/practice-areas";
import { Testimonials } from "@/components/sections/testimonials";
import { AboutUs } from "@/components/sections/about-us";
import { CtaBand } from "@/components/sections/cta-band";
import { firmConfig } from "@/config";

export default function Home() {
  const statsData = firmConfig.stats;

  return (
    <>
      <Hero />
      <StatsStrip items={statsData} />
      <PracticeAreas />
      <Testimonials />
      <AboutUs />
      <CtaBand />
    </>
  );
}

