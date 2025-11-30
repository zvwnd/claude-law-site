"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { HoverButton } from "@/components/ui/hover-button";
import { firmConfig, palette } from "@/config";

export function PracticeAreas() {
  const router = useRouter();
  return (
    <section className="relative overflow-hidden py-20 bg-white">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[320px] z-0"
        aria-hidden="true"
        style={{
          backgroundImage: "url(/stacked-waves-haikei.jpeg)",
          backgroundSize: "auto 320px",
          backgroundPosition: "center bottom",
          backgroundRepeat: "repeat-x",
        }}
      />
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1850px]">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-5 font-heading">
            Learn How We Can Solve Your Immigration Related Problems
          </h2>
          <p className="text-xl text-muted-foreground text-center w-full">
            Guiding clients through every phase of the U.S. immigration journey with strategic
            counsel and responsive representation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
          {firmConfig.practiceAreas.map((area, index) => {
            const titleSize = area.name.length > 20 ? "text-[1.6rem]" : "text-[1.85rem]";
            return (
              <motion.div
                key={area.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <Card className="h-full overflow-hidden border border-border/70 bg-background shadow-[0_24px_55px_rgba(15,23,42,0.14)] hover:shadow-[0_30px_70px_rgba(15,23,42,0.2)] transition-transform duration-300 hover:-translate-y-1 gap-0 py-0 rounded-[22px] max-w-[540px] mx-auto lg:mx-0">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={area.image}
                      alt={area.imageAlt}
                      fill
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                  <CardHeader className="space-y-4 px-7 py-6">
                    <CardTitle className={`font-heading text-foreground leading-tight text-center ${titleSize} md:text-[1.9rem] 2xl:text-[2.1rem]`}>
                      <span className="block min-h-[48px] flex items-end justify-center whitespace-nowrap xl:whitespace-normal">
                        {area.name}
                      </span>
                    </CardTitle>
                    <CardDescription className="text-lg leading-relaxed text-muted-foreground text-balance mt-1">
                      {area.shortDescription}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <HoverButton
            onClick={() => router.push("/services")}
            glowColor={palette.accentLight}
            backgroundColor={palette.primary}
            textColor="#ffffff"
            hoverTextColor={palette.primarySoft}
            className="px-10 py-5 rounded-full text-lg font-semibold tracking-[0.04em] shadow-[0_16px_32px_rgba(11,36,71,0.35)] hover:shadow-[0_20px_40px_rgba(11,36,71,0.45)]"
          >
            Learn More About Our Services
          </HoverButton>
        </div>
      </div>
    </section>
  );
}
