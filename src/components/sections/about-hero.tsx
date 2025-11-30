"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

import { HoverButton } from "@/components/ui/hover-button";
import { palette } from "@/config";

export function AboutHero() {
  const router = useRouter();

  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div className="relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[68rem] -ml-4 lg:-ml-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-10"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground font-heading leading-tight text-balance">
                Dedicated immigration advocates guiding New York families through every chapter of their journey.
              </h1>
              <p className="text-xl text-black max-w-[60rem] font-bold text-balance">
                From first consultations to complex court representation, our attorneys combine decades of experience with unwavering compassion. Learn how we build strategies tailored to your family, business, and future.
              </p>
              <div className="flex flex-col sm:flex-row gap-4" style={{ marginTop: "4rem" }}>
                <HoverButton
                  onClick={() => router.push("/contact")}
                  glowColor={palette.accentLight}
                  backgroundColor={palette.primary}
                  textColor="#ffffff"
                  hoverTextColor="#e0f2ff"
                  className="w-full sm:w-auto px-8 py-5 rounded-lg shadow-[0_16px_32px_rgba(31,58,104,0.35)] font-bold tracking-[0.08em]"
                >
                  Click to Schedule a Consultation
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
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

