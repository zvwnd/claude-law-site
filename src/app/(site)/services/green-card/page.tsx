import type { Metadata } from "next";
import { Globe2, BriefcaseBusiness, Users, Landmark, Shield } from "lucide-react";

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
  title: "Queens & Nassau County Green Card Attorneys | Makabi Law",
  description:
    "Experienced Queens and Nassau County immigration attorneys helping families and employers secure U.S. permanent residency through every available path.",
};

export default function GreenCardPage() {
  return (
    <>
      <ServiceHero
        title="Queens & Nassau County Green Card Attorneys"
        subtitle="Helping You Secure Permanent Residency in the United States"
        description="Makabi Law crafts personalized strategies that transform temporary visas into permanent residence and, ultimately, a pathway to citizenship."
      />

      <ServiceOverviewSplit
        withPattern
        title="Permanent Residence Means Long-Term Security"
        body={`Obtaining a Green Card allows you to live and work in the United States indefinitely, providing stability for your family and a future path to citizenship.

Clients turn to Makabi Law for strategic guidance across employment, family, humanitarian, and investment-based residency categories.`}
        image={{ src: "/greencard service page image.jpg", alt: "Immigration attorney meeting with clients" }}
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
            <h3 className="text-2xl font-semibold text-[#1f3a68]">How do we customize your residency strategy?</h3>
            <ul className="space-y-4 text-[1.24rem] text-foreground/85 leading-relaxed">
              <li className="flex gap-3">
                <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-[#1f3a68]/60" />
                <span>Evaluate eligibility across multiple green card categories to choose the strongest path.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-[#1f3a68]/60" />
                <span>Coordinate documentation with employers, families, and regional centers to avoid delays.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-[#1f3a68]/60" />
                <span>Track USCIS priority dates, Requests for Evidence, and interview preparation from start to finish.</span>
              </li>
            </ul>
          </div>
        </div>
      </ServiceOverviewSplit>

      <KeyStatisticHighlight
        icon={<Globe2 className="h-12 w-12" />}
        label="The U.S. grants over 1 million Green Cards each year across family, employment, and humanitarian categories."
        description="Our firm ensures you stand out in crowded queues by submitting a thorough, compelling permanent residency application."
        source={{
          text: "Docketwise, 2024",
          href: "https://www.docketwise.com/blog/green-card-statistics",
        }}
        accent="navy"
      />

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
          <div className="max-w-[110rem] mx-auto text-center space-y-6 mb-14">
            <h2 className="text-3xl sm:text-4xl xl:text-[3.15rem] font-heading font-bold text-foreground leading-tight lg:whitespace-nowrap">
              All Major Paths to a U.S. Green Card
            </h2>
            <p className="text-[1.42rem] text-foreground/82 leading-relaxed max-w-none mx-auto">
              Whether your journey is employment, family, humanitarian, or investment-based, Makabi Law coordinates every filing and keeps your case moving forward. From PERM labor certification to asylum pathways, we manage documentation, priority dates, and USCIS interviews to secure your permanent residency.
            </p>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            <div className="rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-9 py-11">
              <div className="flex items-center gap-4 text-[#1f3a68] mb-4">
                <BriefcaseBusiness className="h-8 w-8" />
                <h3 className="text-xl font-semibold">Employment Sponsorship</h3>
              </div>
              <p className="text-[1.12rem] text-foreground/78 leading-relaxed">
                From PERM labor certification to Forms I-140 and I-485, we coordinate with employers to secure job-based permanent residency across EB categories.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-9 py-11">
              <div className="flex items-center gap-4 text-[#1f3a68] mb-4">
                <Users className="h-8 w-8" />
                <h3 className="text-xl font-semibold">Family Sponsorship</h3>
              </div>
              <p className="text-[1.12rem] text-foreground/78 leading-relaxed">
                We guide U.S. citizens and permanent residents through Form I-130 petitions, Affidavits of Support, and adjustment of status for loved ones.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-9 py-11">
              <div className="flex items-center gap-4 text-[#1f3a68] mb-4">
                <Globe2 className="h-8 w-8" />
                <h3 className="text-xl font-semibold">Diversity Visa Lottery</h3>
              </div>
              <p className="text-[1.12rem] text-foreground/78 leading-relaxed">
                Makabi Law ensures accurate entry, documentation, and rapid follow-up when clients are selected among the 50,000 annual diversity visas.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-9 py-11">
              <div className="flex items-center gap-4 text-[#1f3a68] mb-4">
                <Landmark className="h-8 w-8" />
                <h3 className="text-xl font-semibold">Investment (EB-5)</h3>
              </div>
              <p className="text-[1.12rem] text-foreground/78 leading-relaxed">
                Investors receive end-to-end support for Form I-526, source of funds analysis, and conditional residence removal when jobs are created.
              </p>
            </div>
            <div className="rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-9 py-11">
              <div className="flex items-center gap-4 text-[#1f3a68] mb-4">
                <Shield className="h-8 w-8" />
                <h3 className="text-xl font-semibold">Asylum & Refugee Pathways</h3>
              </div>
              <p className="text-[1.12rem] text-foreground/78 leading-relaxed">
                After one year with approved asylum or refugee status, we help clients file Form I-485 and document continued eligibility for a green card.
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
          <div className="max-w-[120rem] mx-auto text-center space-y-6 mb-14">
            <h2 className="text-3xl sm:text-4xl xl:text-[3.15rem] font-heading font-bold text-foreground leading-tight lg:whitespace-nowrap">
              Detailed Support Tailored to Your Immigration History
            </h2>
            <p className="text-[1.38rem] text-foreground/85 leading-relaxed max-w-none mx-auto">
              Foreign nationals with permanent job offers may qualify for employment-based green cards. We manage the three-step process — PERM labor certification, Form I-140, and Form I-485 — while coordinating with Human Resources departments to maintain compliance with Department of Labor standards.
            </p>
            <p className="text-[1.38rem] text-foreground/85 leading-relaxed max-w-none mx-auto">
              U.S. citizens can sponsor spouses, parents, children, and siblings; permanent residents can sponsor spouses and unmarried children. Makabi Law prepares Form I-130, collects proof of relationships and finances, and guides families through adjustment of status or consular processing.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div className="relative overflow-hidden rounded-[26px] border border-[#1f3a68]/10 bg-white px-8 py-9 shadow-[0_20px_45px_rgba(15,23,42,0.12)]">
              <div className="mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-[#1f3a68] via-[#6ae8ff] to-transparent" />
              <h3 className="text-[1.25rem] font-semibold text-[#1f3a68] leading-tight">Employment Sponsorship</h3>
              <p className="mt-3 text-[1.12rem] text-foreground/85 leading-relaxed">
                From PERM labor certification to Forms I-140 and I-485, we coordinate with employers to secure job-based permanent residency across EB categories.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-[26px] border border-[#1f3a68]/10 bg-white px-8 py-9 shadow-[0_20px_45px_rgba(15,23,42,0.12)]">
              <div className="mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-[#1f3a68] via-[#6ae8ff] to-transparent" />
              <h3 className="text-[1.25rem] font-semibold text-[#1f3a68] leading-tight">Family Sponsorship</h3>
              <p className="mt-3 text-[1.12rem] text-foreground/85 leading-relaxed">
                We guide U.S. citizens and permanent residents through Form I-130 petitions, Affidavits of Support, and adjustment of status for loved ones.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-[26px] border border-[#1f3a68]/10 bg-white px-8 py-9 shadow-[0_20px_45px_rgba(15,23,42,0.12)]">
              <div className="mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-[#1f3a68] via-[#6ae8ff] to-transparent" />
              <h3 className="text-[1.25rem] font-semibold text-[#1f3a68] leading-tight">Diversity Visa Lottery</h3>
              <p className="mt-3 text-[1.12rem] text-foreground/85 leading-relaxed">
                Makabi Law ensures accurate entry, documentation, and rapid follow-up when clients are selected among the 50,000 annual diversity visas.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-[26px] border border-[#1f3a68]/10 bg-white px-8 py-9 shadow-[0_20px_45px_rgba(15,23,42,0.12)]">
              <div className="mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-[#1f3a68] via-[#6ae8ff] to-transparent" />
              <h3 className="text-[1.25rem] font-semibold text-[#1f3a68] leading-tight">Investment (EB-5)</h3>
              <p className="mt-3 text-[1.12rem] text-foreground/85 leading-relaxed">
                Investors receive end-to-end support for Form I-526, source of funds analysis, and conditional residence removal when jobs are created.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ServiceFinalCta 
        heading="Let us help you secure your Green Card."
        subheading="Our attorneys stand with clients across Queens, Nassau County, and New York City to guide families and employers through every path to permanent residency."
      />

      <Testimonials />
      <AboutWhyUs />
      <CtaBand />
    </>
  );
}
