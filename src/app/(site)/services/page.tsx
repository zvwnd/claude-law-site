import { Metadata } from "next";

import { ServicesHero } from "@/components/sections/services-hero";
import { ServicesOverview } from "@/components/sections/services-overview";
import { PracticeAreas } from "@/components/sections/practice-areas";
import { Testimonials } from "@/components/sections/testimonials";
import { AboutWhyUs } from "@/components/sections/about-why-us";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: "Immigration Legal Services Overview | Makabi Law",
  description:
    "Explore the full range of immigration legal services provided by the Law Office of Perham Makabi. From deportation defense to visas, citizenship, and federal litigation, our team guides clients across Queens and NYC.",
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
