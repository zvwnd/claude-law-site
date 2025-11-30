import type { Metadata } from "next";
import { Sparkles, GraduationCap, ShieldCheck, ClipboardCheck } from "lucide-react";

import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";

import {
  ServiceHero,
  ServiceOverviewSplit,
  KeyStatisticHighlight,
  ServiceFinalCta,
} from "@/components/sections/service-detail";
import { Testimonials } from "@/components/sections/testimonials";
import { AboutWhyUs } from "@/components/sections/about-why-us";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: "U.S. Citizenship & Naturalization Lawyers in NYC | Makabi Law",
  description:
    "Guiding permanent residents across Queens and Nassau County through every step of the U.S. naturalization process with tailored legal support.",
};

const naturalizationSteps = [
  {
    title: "Eligibility & Residency Review",
    description:
      "We confirm your continuous residence, physical presence, and time as a lawful permanent resident to determine the earliest filing date.",
  },
  {
    title: "Good Moral Character Assessment",
    description:
      "Our attorneys flag potential issues, from tax filings to prior citations, and help address them before submitting your naturalization package.",
  },
  {
    title: "N-400 Preparation & Submission",
    description:
      "We assemble documentation, track deadlines, and ensure your Form N-400 reflects a clear, accurate record of your immigration history.",
  },
  {
    title: "Interview & Civics Coaching",
    description:
      "You receive mock interview practice, civics study materials, and in-person representation on the day of your USCIS interview.",
  },
];

export default function CitizenshipPage() {
  return (
    <>
      <ServiceHero
        title="U.S. Citizenship & Naturalization Lawyers in NYC"
        subtitle="Guiding You Through Every Step Toward Citizenship"
        description="Makabi Law turns years of residency into full citizenship with tailored legal guidance, interview preparation, and confident advocacy."
      />

      <ServiceOverviewSplit
        withPattern
        title="Citizenship Unlocks Security, Opportunity, and Belonging"
        body={`Becoming a U.S. citizen opens the door to new opportunities — from lawful employment and public programs to civic participation and security for your family.

For those not born in the United States, naturalization is the pathway to citizenship. This process demands meticulous compliance with immigration laws, precise paperwork, and confident interview preparation.`}
        image={{ src: "/citizenship service page image.jpg", alt: "Immigrant family in New York" }}
        titleClassName="max-w-none text-4xl lg:text-[3.2rem] xl:text-[3.4rem] leading-tight tracking-tight"
        bodyClassName="text-[1.28rem] lg:text-[1.34rem] text-foreground/85"
        contentWidthClassName="max-w-none pr-0 xl:pr-6"
        imageHeightClassName="h-full min-h-[680px]"
        outerContainerClassName="max-w-[1800px]"
        gridClassName="lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1.05fr)] items-stretch"
        imageContainerClassName="lg:self-stretch"
      >
        <div className="relative overflow-hidden rounded-[36px] border border-[#1f3a68]/15 bg-white shadow-[0_24px_55px_rgba(15,23,42,0.12)]">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1f3a68] via-[#6ae8ff] to-[#1f3a68]" aria-hidden="true" />
          <div className="absolute -top-6 -right-8 h-24 w-24 rounded-full bg-[#1f3a68]/10 blur-3xl" aria-hidden="true" />
          <div className="relative px-10 py-10 space-y-5">
            <h3 className="text-2xl font-semibold text-[#1f3a68]">Who qualifies for naturalization?</h3>
            <ul className="space-y-4 text-[1.24rem] text-foreground/85 leading-relaxed">
              <li className="flex gap-3">
                <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-[#1f3a68]/60" />
                <span>Lawful permanent residents who have lived in the U.S. for at least five years (three if married to a citizen).</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-[#1f3a68]/60" />
                <span>Applicants who maintained physical presence for half of that period and avoided long trips abroad.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-[#1f3a68]/60" />
                <span>Individuals able to demonstrate good moral character, civics knowledge, and English proficiency.</span>
              </li>
            </ul>
          </div>
        </div>
      </ServiceOverviewSplit>

      <KeyStatisticHighlight
        icon={<Sparkles className="h-12 w-12" />}
        label="818,500 new U.S. citizens were naturalized in fiscal year 2024."
        description="We help NYC residents join the hundreds of thousands of immigrants who successfully complete the journey to citizenship each year."
        source={{
          text: "USCIS Naturalization Statistics",
          href: "https://www.uscis.gov/citizenship-resource-center/naturalization-statistics",
        }}
        accent="mint"
      />

      <section className="relative overflow-hidden py-20 bg-white">
        <AnimatedGridPattern
          className="text-[#a1c7b6]/50"
          width={60}
          height={60}
          numSquares={75}
          maxOpacity={0.45}
          duration={5}
          repeatDelay={1.2}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.42) 45%, rgba(255,255,255,0.28) 100%)",
          }}
        />
        <div className="relative z-10 container mx-auto px-5 sm:px-8 lg:px-24 xl:px-28 max-w-[1800px]">
          <div className="max-w-[70rem] mx-auto space-y-6 text-center">
            <h2 className="text-3xl sm:text-4xl xl:text-[3.1rem] font-heading font-bold text-foreground leading-tight tracking-tight">
              Naturalization Requirements at a Glance
            </h2>
            <p className="text-[1.32rem] text-foreground/82 leading-relaxed">
              Citizenship applicants must demonstrate five years of lawful permanent residency (or three if married to a U.S. citizen), as well as
              good moral character, financial responsibility, and loyalty to the United States. USCIS will also review your travel history, tax
              compliance, and any prior interaction with law enforcement.
            </p>
            <p className="text-[1.32rem] text-foreground/82 leading-relaxed">
              The civics and English interview is often the most stressful part of the process. Our attorneys walk you through mock interviews,
              help assemble supporting documentation, and attend your appointment to provide immediate legal advocacy if questions arise.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            <div className="rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-8 py-10">
              <div className="flex items-center gap-4 text-[#1f3a68] mb-4">
                <GraduationCap className="h-8 w-8" />
                <h3 className="text-xl font-semibold">Civics & English</h3>
              </div>
              <p className="text-[1.12rem] text-foreground/78 leading-relaxed">
                Prepare with up-to-date study guides and personalized strategies for the civics exam and interview questions.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-8 py-10">
              <div className="flex items-center gap-4 text-[#1f3a68] mb-4">
                <ShieldCheck className="h-8 w-8" />
                <h3 className="text-xl font-semibold">Criminal & Immigration History</h3>
              </div>
              <p className="text-[1.12rem] text-foreground/78 leading-relaxed">
                We scrutinize prior records to ensure disclosure is complete and to seek waivers when past issues could threaten approval.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-8 py-10">
              <div className="flex items-center gap-4 text-[#1f3a68] mb-4">
                <ClipboardCheck className="h-8 w-8" />
                <h3 className="text-xl font-semibold">Document Checklist</h3>
              </div>
              <p className="text-[1.12rem] text-foreground/78 leading-relaxed">
                From tax transcripts to marriage certificates, we organize the paperwork USCIS expects to see at every stage.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24 bg-white">
        <AnimatedGridPattern
          className="text-[#a1c7b6]/50"
          width={60}
          height={60}
          numSquares={75}
          maxOpacity={0.45}
          duration={5}
          repeatDelay={1.2}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.42) 45%, rgba(255,255,255,0.28) 100%)",
          }}
        />
        <div className="relative z-10 container mx-auto px-5 sm:px-8 lg:px-24 xl:px-28 max-w-[1900px]">
          <div className="max-w-[95rem] mx-auto text-center space-y-6 mb-14">
            <h2 className="text-3xl sm:text-4xl xl:text-[3.15rem] font-heading font-bold text-foreground leading-tight lg:whitespace-nowrap">
              We Manage Naturalization From Start to Finish
            </h2>
            <p className="text-[1.5rem] md:text-[1.56rem] text-foreground/85 leading-relaxed max-w-none mx-auto">
              Count on Makabi Law for proactive communication, careful form preparation, and strategic guidance through every USCIS milestone.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {naturalizationSteps.map((item) => (
              <div
                key={item.title}
                className="relative overflow-hidden rounded-[26px] border border-[#1f3a68]/10 bg-white px-8 py-9 shadow-[0_20px_45px_rgba(15,23,42,0.12)]"
              >
                <div className="mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-[#1f3a68] via-[#6ae8ff] to-transparent" />
                <h3 className="text-[1.25rem] font-semibold text-[#1f3a68] leading-tight">{item.title}</h3>
                <p className="mt-3 text-[1.12rem] text-foreground/85 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceFinalCta 
        heading="Let us help secure your path to citizenship."
        subheading="Our attorneys stand with clients across Queens, Nassau County, and New York City to guide families through every step of the naturalization process."
      />

      <Testimonials />
      <AboutWhyUs />
      <CtaBand />
    </>
  );
}
