import { Metadata } from "next";

import { AboutHero } from "@/components/sections/about-hero";
import { AboutOverview } from "@/components/sections/about-overview";
import { PracticeAreas } from "@/components/sections/practice-areas";
import { StatsStrip } from "@/components/sections/stats-strip";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBand } from "@/components/sections/cta-band";
import { AboutWhyUs } from "@/components/sections/about-why-us";

export const metadata: Metadata = {
  title: "About Us | Law Office of Perham Makabi",
  description:
    "Discover the story and team behind the Law Office of Perham Makabi. Learn how our immigration attorneys serve families and businesses across Queens, Nassau, and New York City.",
};

const statsData = [
  { value: "25+", label: "Years of Experience" },
  { value: "20,000+", label: "Clients Served" },
  { value: "4,000+", label: "Families Kept Together" },
];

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

