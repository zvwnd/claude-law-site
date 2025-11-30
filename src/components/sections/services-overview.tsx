"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";

import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { palette } from "@/config";

const serviceHighlights = [
  {
    title: "Citizenship & Naturalization",
    description: "Guiding lawful residents through the path to U.S. citizenship with expert preparation and interview coaching.",
  },
  {
    title: "Visas & Green Cards",
    description: "Immigrant and non-immigrant visas, permanent residency, and family or employment-based sponsorships.",
  },
  {
    title: "Asylum & Humanitarian Relief",
    description: "Representation for asylum, refugee status, TPS, DACA, U Visas, and VAWA petitions.",
  },
  {
    title: "Investor & Religious Worker Visas",
    description: "Support for qualified EB-5 investors and religious employment-based immigration petitions.",
  },
  {
    title: "Deportation & Removal Defense",
    description: "Skilled detention advocacy, bond hearings, and appeals to protect your right to remain in the U.S.",
  },
  {
    title: "Federal Litigation & Criminal Matters",
    description: "Hardship waivers, vacating guilty pleas, and federal court actions to uphold your immigration rights.",
  },
];

export function ServicesOverview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = serviceHighlights[activeIndex];

  return (
    <section className="relative overflow-hidden py-24 bg-white">
      <AnimatedGridPattern
        className="text-[#a1c7b6]/50"
        width={60}
        height={60}
        numSquares={80}
        maxOpacity={0.45}
        duration={5}
        repeatDelay={1.2}
      />
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url(/stacked-waves-haikei copy.jpeg)",
            backgroundSize: "auto 360px",
            backgroundPosition: "center top",
            backgroundRepeat: "repeat-x",
            opacity: 0.28,
          }}
        />
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.42) 45%, rgba(255,255,255,0.28) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-5 sm:px-10 lg:px-24 max-w-[1840px]">
        <div className="grid gap-20 xl:gap-24 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1.1fr)] items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-10 pr-6 xl:pr-12"
          >
            <h2 className="text-3xl sm:text-4xl 2xl:text-[3.25rem] font-heading font-bold text-foreground leading-tight text-balance">
              Comprehensive Immigration Guidance for Every Stage
            </h2>
            <p className="text-[1.35rem] text-foreground/80 leading-relaxed">
              At The Law Office of Perham Makabi, we provide trusted, compassionate, and results-driven representation across the full spectrum of U.S. immigration law. Serving clients throughout Queens, Nassau County, and the greater New York City area, our mission is to guide individuals, families, and businesses through every stage of the immigration process — from entry and residency to citizenship and beyond. We take the time to understand your unique goals, carefully prepare your case, and stand by your side at every step to secure the best possible outcome.
            </p>
            <div className="space-y-6">
              <p className="font-semibold text-foreground text-xl tracking-[0.24em] uppercase">
                Our Immigration Services Include
              </p>
              <div className="flex flex-col xl:flex-row gap-12 xl:gap-16">
                <div className="flex-1 space-y-4">
                  {serviceHighlights.map((item, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={item.title}
                        onClick={() => setActiveIndex(index)}
                        className={cn(
                          "group w-full text-left rounded-3xl border border-transparent px-8 py-6 transition-all duration-200",
                          "bg-white/80 backdrop-blur-sm shadow-[0_18px_40px_rgba(15,23,42,0.08)]",
                          isActive
                            ? `border-[${palette.primary}] text-white shadow-[0_28px_65px_rgba(31,58,104,0.35)]`
                            : "hover:border-[#0f3c80]/25 hover:shadow-[0_24px_55px_rgba(15,23,42,0.12)]",
                        )}
                        style={isActive ? { backgroundColor: palette.primary, borderColor: palette.primary } : {}}
                      >
                        <div className="relative flex items-center gap-4">
                          {!isActive && (
                            <span className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#9cd3b3]/45 via-[#c8e7d4]/25 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                          )}
                          <div
                            className={cn(
                              "h-12 w-12 rounded-full flex items-center justify-center transition-colors relative z-[1]",
                              isActive ? "bg-white" : "bg-[#0f3c80]/8 text-[#0f3c80]/70",
                            )}
                            style={isActive ? { color: palette.primary } : {}}
                          >
                            <CheckCircle2 className="h-6 w-6" />
                          </div>
                          <span
                            className={cn(
                              "text-[1.35rem] font-semibold leading-tight relative z-[1]",
                              isActive ? "text-white" : "text-foreground/80 group-hover:text-foreground",
                            )}
                          >
                            {item.title}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="flex-[1.35]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeService.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      className="relative rounded-[44px] border border-[#0f3c80]/18 bg-white/95 shadow-[0_36px_80px_rgba(15,23,42,0.18)] px-12 py-18 backdrop-blur-sm"
                    >
                      <div className="absolute inset-0 rounded-[44px] border border-white/30" aria-hidden="true" />
                      <div className="relative space-y-6">
                        <h3 className="text-[1.9rem] font-heading font-semibold leading-snug text-foreground">
                          {activeService.title}
                        </h3>
                        <p className="text-[1.35rem] leading-relaxed text-foreground/80">
                          {activeService.description}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
            <p className="text-[1.35rem] text-foreground/80 leading-relaxed">
              Whether you’re seeking to reunite with family, pursue new opportunities, or defend your ability to stay in the United States, Makabi Law delivers the experience, strategy, and compassion needed to help you achieve lasting security and peace of mind.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative h-full"
          >
            <div className="relative h-full min-h-[700px] overflow-hidden rounded-[40px] border border-slate-200 shadow-[0_36px_70px_rgba(15,23,42,0.16)] bg-white">
              <Image
                src="/legal overview image.jpg"
                alt="Legal services overview"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
