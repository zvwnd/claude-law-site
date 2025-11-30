"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { firmConfig, palette } from "@/config";

export function AboutOverview() {
  return (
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

      <div className="relative z-10 container mx-auto px-5 sm:px-8 lg:px-16 max-w-[1680px]">
        <div className="grid gap-20 xl:gap-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="space-y-8 pr-6"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-heading font-bold text-foreground leading-tight text-balance">
              {firmConfig.about.title}
            </h2>
            {firmConfig.about.firmStory.map((paragraph, index) => (
              <p key={index} className="text-lg text-foreground/80 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative h-full flex flex-col gap-6"
          >
            <div className="relative overflow-hidden rounded-[32px] border border-slate-200 shadow-[0_26px_50px_rgba(15,23,42,0.14)] bg-white">
              <Image
                src="/about us - office.jpg"
                alt="Makabi Law office exterior"
                width={1400}
                height={1000}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div className="relative overflow-hidden rounded-[32px] border border-slate-200 shadow-[0_26px_50px_rgba(15,23,42,0.14)] bg-white">
              <Image
                src="/about us - team.jpg"
                alt="Makabi Law team together"
                width={1400}
                height={1000}
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

