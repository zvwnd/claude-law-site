"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

import { HoverButton } from "@/components/ui/hover-button";
import { firmConfig, palette } from "@/config";

export function ServicesHero() {
  const router = useRouter();

  const handleScrollToForm = () => {
    if (typeof window !== "undefined") {
      const target = document.getElementById("contact-form");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    router.push("/services#contact-form");
  };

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
                Explore Our Legal Service Offerings
              </h1>
              <p className="text-xl text-black max-w-[68rem] font-bold text-balance">
                Our firm guides clients through every phase of the U.S. immigration journey — from deportation defense to citizenship and green card applications. With experienced immigration attorneys serving Queens, Nassau County, and the greater New York City area, we provide strategic counsel, responsive representation, and unwavering advocacy to help you build a secure future in America.
              </p>
              <div className="flex flex-col sm:flex-row gap-4" style={{ marginTop: "4rem" }}>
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
                  onClick={handleScrollToForm}
                  glowColor={palette.accentLight}
                  backgroundColor="#ffffff"
                  textColor="#1f2937"
                  hoverTextColor="#0f172a"
                  className="w-full sm:w-auto px-8 py-5 rounded-lg shadow-[0_14px_28px_rgba(15,23,42,0.15)] font-bold tracking-[0.08em] border border-slate-200"
                >
                  <span className="flex items-center gap-3 text-2xl">
                    <Image
                      src="/file.svg"
                      alt="Send a Message"
                      width={36}
                      height={36}
                      className="w-9 h-9"
                    />
                    Send Us a Message!
                  </span>
                </HoverButton>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
