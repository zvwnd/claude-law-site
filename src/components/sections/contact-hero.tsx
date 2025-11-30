"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Check } from "lucide-react";
import { useRouter } from "next/navigation";

import { HoverButton } from "@/components/ui/hover-button";
import { firmConfig, palette } from "@/config";

const supportList = [
  "Live guidance for detained or urgent matters",
  "Full-service immigration filings prepared in-house",
  "Consultations available in English and Spanish",
];

export function ContactHero() {
  const router = useRouter();
  return (
    <section className="relative overflow-visible pb-32 pt-20 lg:pt-28 lg:pb-40">
      <div className="relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10 max-w-[68rem] -ml-4 lg:-ml-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground font-heading leading-tight text-balance">
                Contact our office to get real answers from attorneys who focus on immigration.
              </h1>
              <p className="text-lg md:text-xl text-black max-w-[62rem] font-bold leading-relaxed text-balance">
                Whether you are defending against removal, seeking a family-based visa, or planning business immigration,
                our team treats your matter with urgency and precision. Start your consultation today and understand the path forward.
              </p>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-4"
            >
              {supportList.map((item) => (
                <li key={item} className="flex items-start gap-3 text-foreground text-lg font-bold">
                  <span
                    className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: `${palette.primary}dd` }}
                  >
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <HoverButton
                onClick={() => (window.location.href = `tel:${firmConfig.phone}`)}
                glowColor={palette.accentLight}
                backgroundColor={palette.primary}
                textColor="#ffffff"
                hoverTextColor="#e0f2ff"
                className="w-full sm:w-auto px-8 py-5 rounded-lg shadow-[0_16px_32px_rgba(31,58,104,0.35)] font-bold tracking-[0.08em]"
              >
                <span className="flex items-center gap-3 text-2xl">
                  <Image
                    src="/phone-icon.png"
                    alt={`Call ${firmConfig.name}`}
                    width={40}
                    height={40}
                    className="w-10 h-10"
                  />
                  Call Today!
                </span>
              </HoverButton>
              <HoverButton
                onClick={() => router.push("/practice-areas")}
                glowColor={palette.accentLight}
                backgroundColor="#ffffff"
                textColor="#1f2937"
                hoverTextColor="#0f172a"
                className="w-full sm:w-auto px-8 py-5 rounded-lg shadow-[0_14px_28px_rgba(15,23,42,0.15)] font-bold tracking-[0.08em] border border-slate-200"
              >
                Click to See Our Practice Areas
              </HoverButton>
            </motion.div>
          </div>
      </div>
      </div>
      <div className="absolute bottom-[-26px] left-1/2 -translate-x-1/2 z-20">
        <div
          className="group inline-flex items-center gap-4 rounded-full border bg-white px-6 py-3 shadow-[0_16px_36px_rgba(17,49,103,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(2,127,125,0.3)]"
          style={{ borderColor: `${palette.accent}4d` }}
        >
          <span
            className="text-sm font-semibold tracking-[0.24em] uppercase whitespace-nowrap transition-colors duration-300"
            style={{ color: palette.primary }}
          >
            Send a Message Below!
          </span>
          <ArrowDown
            className="h-6 w-6 transition-colors duration-300"
            style={{ color: palette.primary }}
          />
        </div>
      </div>
    </section>
  );
}

