import type { Metadata } from "next";
import { ShieldAlert, Gavel, Scale, FileWarning } from "lucide-react";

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
  title: "Deportation Defense Attorneys in Queens & Nassau County | Makabi Law",
  description:
    "Trusted deportation defense lawyers in Queens and Nassau County helping clients respond to NTAs, bond hearings, and BIA appeals with strategic representation.",
};

const deportationGrounds = [
  {
    title: "Entry Without Authorization",
    description:
      "We examine how you entered the country, identify potential waivers, and contest government allegations when documentation is incomplete or inaccurate.",
  },
  {
    title: "Visa & Status Violations",
    description:
      "Overstays and alleged unauthorized employment can often be challenged. We assemble proof of compliance, hardship, or eligibility for adjustment of status.",
  },
  {
    title: "Criminal Allegations",
    description:
      "When convictions trigger removal, we analyze the statute, explore post-conviction relief, and pursue cancellation of removal or waiver options.",
  },
  {
    title: "Asylum Denials & Public Charge",
    description:
      "If asylum is denied or the government claims you may become a public charge, we prepare new evidence, motions to reopen, or humanitarian defenses.",
  },
];

const defenseSupport = [
  {
    title: "Notice to Appear & Bond Hearings",
    description:
      "We move quickly after an ICE arrest to secure bond, contest detention, and challenge the government’s charges raised in the Notice to Appear (NTA).",
  },
  {
    title: "Removal Hearings & Appeals",
    description:
      "Our team prepares testimony, gathers documentation, and represents you before the immigration judge — then files appeals to the BIA when necessary.",
  },
];

const detailedSupport = [...deportationGrounds, ...defenseSupport];

export default function DeportationDefensePage() {
  return (
    <>
        <ServiceHero
          title="Deportation Defense Attorneys in Queens & Nassau County"
          subtitle="Protecting Your Right to Remain in the United States"
          description="When removal proceedings threaten your future, Makabi Law builds a fearless, evidence-driven defense to keep you with your family in New York."
        />

        <ServiceOverviewSplit
          withPattern
          title="Experienced Removal Defense for Families Across New York"
          body={`For many around the world, immigrating to the United States represents the opportunity of a lifetime. Unfortunately, for thousands each year, that dream is threatened by deportation or removal proceedings.

Under the Immigration and Nationality Act (INA), deportation matters fall into two categories: inadmissibility for those seeking entry, and removal for individuals already in the U.S. challenged by the government.`}
          image={{ src: "/deportation defense page image.jpg", alt: "Immigration attorney discussing deportation defense strategy" }}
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
              <h3 className="text-2xl font-semibold text-[#1f3a68]">What triggers a deportation case?</h3>
              <ul className="space-y-4 text-[1.24rem] text-foreground/85 leading-relaxed">
                <li className="flex gap-3">
                  <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-[#1f3a68]/60" />
                  <span>Entering without valid authorization or overstaying a visa.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-[#1f3a68]/60" />
                  <span>Accusations of status violations, criminal convictions, or membership in restricted organizations.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-[#1f3a68]/60" />
                  <span>Asylum denials or being labeled a public charge within five years of entry.</span>
                </li>
              </ul>
            </div>
          </div>
        </ServiceOverviewSplit>

        <KeyStatisticHighlight
          icon={<ShieldAlert className="h-12 w-12" />}
          label="Nearly 1 in 4 U.S. adults worry that they or someone close to them could be deported."
          description="Our clients are not alone — the fear of removal impacts families throughout Queens, Nassau County, and the greater NYC area."
          source={{
            text: "Pew Research Center, 2025",
            href: "https://www.pewresearch.org/short-reads/2025/06/27/about-1-in-4-us-adults-worry-they-or-someone-close-to-them-could-be-deported/",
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
          <div className="relative z-10 container mx-auto px-5 sm:px-8 lg:px-24 xl:px-28 max-w-[1800px]">
            <div className="max-w-[70rem] mx-auto space-y-6 text-center">
              <h2 className="text-3xl sm:text-4xl xl:text-[3.1rem] font-heading font-bold text-foreground leading-tight tracking-tight">
                The Deportation Process, Explained
              </h2>
              <p className="text-[1.32rem] text-foreground/82 leading-relaxed">
                A typical deportation case begins with an arrest or detainment by Immigration and Customs Enforcement (ICE), followed by a Notice to
                Appear (NTA) that outlines the government’s reasons for removal. Bond hearings and subsequent deportation hearings determine whether you
                may stay in the country or must depart.
              </p>
              <p className="text-[1.32rem] text-foreground/82 leading-relaxed">
                If an immigration judge issues an unfavorable decision, the case may be appealed to the Board of Immigration Appeals (BIA) within 30 days.
                Missing deadlines or appearing unprepared can close off legal options — which is why focused representation matters from day one.
              </p>
            </div>

            <div className="relative mt-16">
              <div className="hidden lg:block absolute left-[8%] right-[8%] top-[70px] h-px bg-gradient-to-r from-transparent via-[#1f3a68]/30 to-transparent" />
              <div className="grid gap-6 lg:grid-cols-3 lg:gap-10">
                {[
                  {
                    icon: <Gavel className="h-7 w-7" />,
                    title: "Bond & Master Calendar Hearings",
                    body: "We advocate for release on bond, then build defenses and relief strategies for the master calendar hearing.",
                  },
                  {
                    icon: <Scale className="h-7 w-7" />,
                    title: "Individual (Merits) Hearing",
                    body: "We present evidence, prepare witnesses, and deliver arguments focused on cancellation of removal, asylum, or waiver eligibility.",
                  },
                  {
                    icon: <FileWarning className="h-7 w-7" />,
                    title: "Appeals & Motions",
                    body: "When necessary, we file appeals to the BIA or motions to reopen, preserving your right to stay while new evidence is considered.",
                  },
                ].map((item, idx) => (
                  <div
                    key={item.title}
                    className="group relative flex flex-col justify-between rounded-[32px] border border-[#1f3a68]/15 bg-white/95 shadow-[0_22px_55px_rgba(15,23,42,0.12)] px-8 pt-16 pb-10"
                  >
                    <span className="absolute -top-8 -right-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#1f3a68] text-white text-base font-semibold shadow-[0_14px_30px_rgba(15,23,42,0.25)]">
                      {(idx + 1).toString().padStart(2, "0")}
                    </span>
                    <div className="flex items-start gap-6">
                      <div className="relative flex h-[78px] w-[78px] min-w-[78px] items-center justify-center rounded-2xl bg-[#1f3a68]/10 text-[#1f3a68] shadow-[0_12px_30px_rgba(15,23,42,0.12)]">
                        <div className="absolute inset-[6px] rounded-xl border border-[#1f3a68]/15 bg-white/85" />
                        <div className="relative flex h-14 w-14 items-center justify-center text-[#1f3a68]">
                          {item.icon}
                        </div>
                      </div>
                      <div className="space-y-3 text-left">
                        <h3 className="text-2xl font-semibold text-[#1f3a68]">{item.title}</h3>
                        <p className="text-[1.12rem] text-foreground/78 leading-relaxed">{item.body}</p>
                      </div>
                    </div>
                  </div>
                ))}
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
                How Makabi Law Builds a Strong Removal Defense
              </h2>
              <p className="text-[1.5rem] md:text-[1.56rem] text-foreground/85 leading-relaxed max-w-none mx-auto">
                 Every deportation case is urgent and personal. Our attorneys identify the government&apos;s evidence, evaluate relief options, and stand beside you in every hearing.
               </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {detailedSupport.map((item) => (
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

        <ServiceFinalCta />

        <Testimonials />
        <AboutWhyUs />
        <CtaBand />
    </>
  );
}
