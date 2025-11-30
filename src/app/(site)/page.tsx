import { Hero } from "@/components/sections/hero";
import { StatsStrip } from "@/components/sections/stats-strip";
import { PracticeAreas } from "@/components/sections/practice-areas";
import { Testimonials } from "@/components/sections/testimonials";
import { AboutUs } from "@/components/sections/about-us";
import { CtaBand } from "@/components/sections/cta-band";

export default function Home() {
  const statsData = [
    { value: "25+", label: "Years of Experience" },
    { value: "20,000+", label: "Clients Served" },
    { value: "4,000+", label: "Families Kept Together" },
  ];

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

