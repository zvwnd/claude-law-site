import { Metadata } from "next";
import { firmConfig } from "@/config";

import { ServicesHero } from "@/components/sections/services-hero";
import { ServicesOverview } from "@/components/sections/services-overview";
import { PracticeAreas } from "@/components/sections/practice-areas";
import { Testimonials } from "@/components/sections/testimonials";
import { AboutWhyUs } from "@/components/sections/about-why-us";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: `Services | ${firmConfig.name}`,
  description: `Explore the full range of immigration legal services provided by ${firmConfig.name}. ${firmConfig.description}`,
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesOverview />
      <PracticeAreas />
      <Testimonials />
      <AboutWhyUs />
      <CtaBand />
    </>
  );
}
