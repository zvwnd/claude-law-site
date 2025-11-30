import type { Metadata } from "next";
import { Building2, Briefcase, Globe, Plane, Award, Network, Rocket } from "lucide-react";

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
  title: "Business Immigration & Work Visa Lawyers in NYC | Makabi Law",
  description:
    "Attorneys helping New York employers and professionals secure H-1B, O-1, L-1, and other work visas with responsive counseling and compliance support.",
};

export default function BusinessImmigrationPage() {
  return (
    <>
      <ServiceHero
        title="Business Immigration & Work Visa Lawyers in NYC"
        subtitle="Helping Employers and Professionals Navigate Work Visa Options"
        description="From Fortune 500 companies to startups, Makabi Law secures the visas that keep your talent working and your business competitive."
      />

      <ServiceOverviewSplit
        withPattern
        title="Global Talent Powers New York Businesses"
        body={`Global talent is critical to the success of American businesses. We guide employers and skilled professionals in Queens, Nassau County, and NYC through every facet of business immigration — from petition strategy to compliance.

From H-1B specialty occupations to O-1 extraordinary ability visas, we manage every step of the process to keep your workforce compliant and your business competitive.`}
        image={{ src: "/business immigration service page.jpg", alt: "Business immigration attorney consulting with employer" }}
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
            <h3 className="text-2xl font-semibold text-[#1f3a68]">Common visa categories we manage</h3>
            <ul className="space-y-4 text-[1.24rem] text-foreground/85 leading-relaxed">
              <li className="flex gap-3">
                <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-[#1f3a68]/60" />
                <span>Specialty occupation professionals using H-1B or H-1B1 visas.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-[#1f3a68]/60" />
                <span>Executives, managers, and specialized knowledge employees transferring on L-1 visas.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-[#1f3a68]/60" />
                <span>O-1 extraordinary ability visas for artists, athletes, researchers, and innovators.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-[#1f3a68]/60" />
                <span>Seasonal and training programs utilizing H-2 and H-3 classifications.</span>
              </li>
            </ul>
          </div>
        </div>
      </ServiceOverviewSplit>

      <KeyStatisticHighlight
        icon={<Building2 className="h-12 w-12" />}
        label="The U.S. approved roughly 400,000 H-1B visa applications in FY 2024 — double the approvals from 2000."
        description="Rapid growth in skilled-worker visas makes thorough filings and compliance planning essential for employers across New York."
        source={{
          text: "Pew Research Center, 2025",
          href: "https://www.pewresearch.org/short-reads/2025/03/04/what-we-know-about-the-us-h-1b-visa-program/",
        }}
        accent="navy"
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
        <div className="relative z-10 container mx-auto px-5 sm:px-8 lg:px-24 xl:px-28 max-w-[2000px]">
          <div className="max-w-[70rem] mx-auto space-y-6 text-center">
            <h2 className="text-3xl sm:text-4xl xl:text-[3.1rem] font-heading font-bold text-foreground leading-tight tracking-tight">
              Business Immigration Visas We Support
            </h2>
          </div>

          <div className="relative mt-16">
            <div className="grid gap-6 lg:grid-cols-3 lg:gap-10">
              <div className="group relative flex flex-col justify-between rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-8 pt-16 pb-10">
                <div className="flex items-start gap-6">
                  <div className="relative flex h-[78px] w-[78px] min-w-[78px] items-center justify-center rounded-2xl bg-[#1f3a68]/10 text-[#1f3a68] shadow-[0_12px_30px_rgba(15,23,42,0.12)]">
                    <div className="absolute inset-[6px] rounded-xl border border-[#1f3a68]/15 bg-white/85" />
                    <div className="relative flex h-14 w-14 items-center justify-center text-[#1f3a68]">
                      <Briefcase className="h-7 w-7" />
                    </div>
                  </div>
                  <div className="space-y-3 text-left">
                    <h3 className="text-2xl font-semibold text-[#1f3a68]">H-1B Specialty Occupations</h3>
                    <p className="text-[1.12rem] text-foreground/78 leading-relaxed">
                      We manage Labor Condition Applications (LCA), USCIS petitions, and documentation for employers hiring foreign professionals in technology, finance, healthcare, and more.
                    </p>
                  </div>
                </div>
              </div>
              <div className="group relative flex flex-col justify-between rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-8 pt-16 pb-10">
                <div className="flex items-start gap-6">
                  <div className="relative flex h-[78px] w-[78px] min-w-[78px] items-center justify-center rounded-2xl bg-[#1f3a68]/10 text-[#1f3a68] shadow-[0_12px_30px_rgba(15,23,42,0.12)]">
                    <div className="absolute inset-[6px] rounded-xl border border-[#1f3a68]/15 bg-white/85" />
                    <div className="relative flex h-14 w-14 items-center justify-center text-[#1f3a68]">
                      <Plane className="h-7 w-7" />
                    </div>
                  </div>
                  <div className="space-y-3 text-left">
                    <h3 className="text-2xl font-semibold text-[#1f3a68]">L-1 Intracompany Transfers</h3>
                    <p className="text-[1.12rem] text-foreground/78 leading-relaxed">
                      For multinational executives and specialized knowledge employees, we craft petitions demonstrating qualifying roles abroad and in the United States.
                    </p>
                  </div>
                </div>
              </div>
              <div className="group relative flex flex-col justify-between rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-8 pt-16 pb-10">
                <div className="flex items-start gap-6">
                  <div className="relative flex h-[78px] w-[78px] min-w-[78px] items-center justify-center rounded-2xl bg-[#1f3a68]/10 text-[#1f3a68] shadow-[0_12px_30px_rgba(15,23,42,0.12)]">
                    <div className="absolute inset-[6px] rounded-xl border border-[#1f3a68]/15 bg-white/85" />
                    <div className="relative flex h-14 w-14 items-center justify-center text-[#1f3a68]">
                      <Award className="h-7 w-7" />
                    </div>
                  </div>
                  <div className="space-y-3 text-left">
                    <h3 className="text-2xl font-semibold text-[#1f3a68]">O-1 Extraordinary Ability</h3>
                    <p className="text-[1.12rem] text-foreground/78 leading-relaxed">
                      We highlight achievements and industry recognition to obtain visas for artists, scientists, athletes, and entrepreneurs at the peak of their fields.
                    </p>
                  </div>
                </div>
              </div>
              <div className="group relative flex flex-col justify-between rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-8 pt-16 pb-10">
                <div className="flex items-start gap-6">
                  <div className="relative flex h-[78px] w-[78px] min-w-[78px] items-center justify-center rounded-2xl bg-[#1f3a68]/10 text-[#1f3a68] shadow-[0_12px_30px_rgba(15,23,42,0.12)]">
                    <div className="absolute inset-[6px] rounded-xl border border-[#1f3a68]/15 bg-white/85" />
                    <div className="relative flex h-14 w-14 items-center justify-center text-[#1f3a68]">
                      <Network className="h-7 w-7" />
                    </div>
                  </div>
                  <div className="space-y-3 text-left">
                    <h3 className="text-2xl font-semibold text-[#1f3a68]">H-2 Seasonal & Temporary Labor</h3>
                    <p className="text-[1.12rem] text-foreground/78 leading-relaxed">
                      Employers in construction, hospitality, agriculture, and landscaping rely on us to document domestic recruitment and secure H-2 visas quickly.
                    </p>
                  </div>
                </div>
              </div>
              <div className="group relative flex flex-col justify-between rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-8 pt-16 pb-10">
                <div className="flex items-start gap-6">
                  <div className="relative flex h-[78px] w-[78px] min-w-[78px] items-center justify-center rounded-2xl bg-[#1f3a68]/10 text-[#1f3a68] shadow-[0_12px_30px_rgba(15,23,42,0.12)]">
                    <div className="absolute inset-[6px] rounded-xl border border-[#1f3a68]/15 bg-white/85" />
                    <div className="relative flex h-14 w-14 items-center justify-center text-[#1f3a68]">
                      <Rocket className="h-7 w-7" />
                    </div>
                  </div>
                  <div className="space-y-3 text-left">
                    <h3 className="text-2xl font-semibold text-[#1f3a68]">H-3 Training Programs</h3>
                    <p className="text-[1.12rem] text-foreground/78 leading-relaxed">
                      We design training plans and compliance structures so participants gain specialized skills without violating program rules.
                    </p>
                  </div>
                </div>
              </div>
              <div className="group relative flex flex-col justify-between rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-8 pt-16 pb-10">
                <div className="flex items-start gap-6">
                  <div className="relative flex h-[78px] w-[78px] min-w-[78px] items-center justify-center rounded-2xl bg-[#1f3a68]/10 text-[#1f3a68] shadow-[0_12px_30px_rgba(15,23,42,0.12)]">
                    <div className="absolute inset-[6px] rounded-xl border border-[#1f3a68]/15 bg-white/85" />
                    <div className="relative flex h-14 w-14 items-center justify-center text-[#1f3a68]">
                      <Globe className="h-7 w-7" />
                    </div>
                  </div>
                  <div className="space-y-3 text-left">
                    <h3 className="text-2xl font-semibold text-[#1f3a68]">Long-Term Status Planning</h3>
                    <p className="text-[1.12rem] text-foreground/78 leading-relaxed">
                      From compliance audits to green card strategy, we help businesses keep key contributors in the United States for the long term.
                    </p>
                  </div>
                </div>
              </div>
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
              Business Immigration Support That Scales With Your Workforce
            </h2>
            <p className="text-[1.5rem] md:text-[1.56rem] text-foreground/85 leading-relaxed max-w-none mx-auto">
              Our attorneys partner with HR leaders, founders, and global mobility teams to protect projects, deadlines, and people.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div className="relative overflow-hidden rounded-[26px] border border-[#1f3a68]/10 bg-white px-8 py-9 shadow-[0_20px_45px_rgba(15,23,42,0.12)]">
              <div className="mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-[#1f3a68] via-[#6ae8ff] to-transparent" />
              <h3 className="text-[1.25rem] font-semibold text-[#1f3a68] leading-tight">Visa Strategy & Eligibility</h3>
              <p className="mt-3 text-[1.12rem] text-foreground/85 leading-relaxed">
                We evaluate company needs, job descriptions, and candidate credentials to identify the best temporary or permanent visa solution.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-[26px] border border-[#1f3a68]/10 bg-white px-8 py-9 shadow-[0_20px_45px_rgba(15,23,42,0.12)]">
              <div className="mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-[#1f3a68] via-[#6ae8ff] to-transparent" />
              <h3 className="text-[1.25rem] font-semibold text-[#1f3a68] leading-tight">Employer Petition Support</h3>
              <p className="mt-3 text-[1.12rem] text-foreground/85 leading-relaxed">
                Our team drafts Labor Condition Applications, USCIS petitions, and supporting evidence that withstands audits and RFEs.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-[26px] border border-[#1f3a68]/10 bg-white px-8 py-9 shadow-[0_20px_45px_rgba(15,23,42,0.12)]">
              <div className="mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-[#1f3a68] via-[#6ae8ff] to-transparent" />
              <h3 className="text-[1.25rem] font-semibold text-[#1f3a68] leading-tight">Compliance & Site Visit Readiness</h3>
              <p className="mt-3 text-[1.12rem] text-foreground/85 leading-relaxed">
                We prepare HR teams for USCIS or DOL inquiries with policy reviews, recordkeeping guidance, and post-approval monitoring.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-[26px] border border-[#1f3a68]/10 bg-white px-8 py-9 shadow-[0_20px_45px_rgba(15,23,42,0.12)]">
              <div className="mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-[#1f3a68] via-[#6ae8ff] to-transparent" />
              <h3 className="text-[1.25rem] font-semibold text-[#1f3a68] leading-tight">Talent Retention Planning</h3>
              <p className="mt-3 text-[1.12rem] text-foreground/85 leading-relaxed">
                Makabi Law builds long-term immigration roadmaps so key hires can transition from temporary visas to permanent residency.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ServiceFinalCta 
        heading="Let us help protect your future opportunities."
        subheading="Our attorneys stand with employers and professionals across Queens, Nassau County, and New York City to secure work visas and maintain compliance."
      />

      <Testimonials />
      <AboutWhyUs />
      <CtaBand />
    </>
  );
}
