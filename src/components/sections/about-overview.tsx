"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";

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
              A New York Immigration Law Firm with Heart and Vision
            </h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Perham Makabi’s journey embodies the American Dream. Arriving in the United States at the age of six —
              without knowing English or the culture — he grew up navigating the same challenges faced by many of his
              clients today. Inspired by his own immigration story, Mr. Makabi became a dedicated immigration lawyer,
              driven by the belief that every individual deserves the opportunity to build a secure and fulfilling life in America.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Founded in 2011, the Law Office of Perham Makabi has since become a trusted name in immigration law across
              Queens, Nassau County, and the greater New York City area. Our firm proudly represents individuals and families
              in deportation defense, green card and visa applications, citizenship and naturalization, asylum, and business
              immigration matters.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              At Makabi Law, our experienced immigration attorneys and paralegals provide personalized attention, compassion,
              and skill in every case. We take the time to understand your full story, explain every option, and build a strong
              strategy tailored to your goals. For detained clients, our team visits detention centers as often as necessary to
              gather information and ensure your rights are fully protected. In court, we advocate relentlessly—presenting your
              case clearly, confidently, and persuasively before the judge.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              In today’s complex and uncertain immigration landscape, Makabi Law is here to offer clarity, confidence, and hope.
              Our mission is simple: to help you and your family achieve safety, stability, and the future you deserve in the United States.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed font-semibold">
              We look forward to guiding you every step of the way.
            </p>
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

