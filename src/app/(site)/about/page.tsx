import { Metadata } from "next";
import { firmConfig } from "@/config";

import { AboutHero } from "@/components/sections/about-hero";
import { AboutOverview } from "@/components/sections/about-overview";
import { PracticeAreas } from "@/components/sections/practice-areas";
import { StatsStrip } from "@/components/sections/stats-strip";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBand } from "@/components/sections/cta-band";
import { AboutWhyUs } from "@/components/sections/about-why-us";

export const metadata: Metadata = {
  title: `About Us | ${firmConfig.name}`,
  description: `Discover the story and team behind ${firmConfig.name}. ${firmConfig.description}`,
};

const statsData = firmConfig.stats;

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <StatsStrip items={statsData} />
      <AboutOverview />
      <PracticeAreas />
      <AboutWhyUs />
      <Testimonials />
      <CtaBand />
    </>
  );
}

