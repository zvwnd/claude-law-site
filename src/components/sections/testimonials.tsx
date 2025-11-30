"use client";

import { TestimonialsColumn, type TestimonialItem } from "@/components/ui/testimonials-columns-1";
import { Star, StarHalf } from "lucide-react";
import Image from "next/image";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { firmConfig, palette } from "@/config";

const testimonialsData: TestimonialItem[] = firmConfig.testimonials;

const firstColumn = testimonialsData.slice(0, Math.ceil(testimonialsData.length / 4));
const secondColumn = testimonialsData.slice(Math.ceil(testimonialsData.length / 4), Math.ceil(testimonialsData.length / 2));
const thirdColumn = testimonialsData.slice(Math.ceil(testimonialsData.length / 2), Math.ceil(testimonialsData.length * 3 / 4));
const fourthColumn = testimonialsData.slice(Math.ceil(testimonialsData.length * 3 / 4));

export function Testimonials({ variant }: { variant?: "default" | "muted" }) {
  const rating = firmConfig.reviews.rating;
  const reviewCount = firmConfig.reviews.count;

  const overlayGradient =
    variant === "muted"
      ? "linear-gradient(180deg, rgba(245,246,247,0.85) 0%, rgba(245,246,247,0.65) 45%, rgba(245,246,247,0.45) 100%)"
      : "linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.42) 45%, rgba(255,255,255,0.28) 100%)";

  return (
      <section
        className={`relative overflow-hidden py-24 ${
          variant === "muted" ? "bg-[#f5f6f7]" : "bg-white"
        }`}
      >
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
          background: overlayGradient,
        }}
      />
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-12 max-w-[2400px]">
        <div className="lg:grid lg:grid-cols-[minmax(0,600px)_minmax(0,1fr)] gap-12 items-start">
          {/* Left Column: Headings + Google Badge */}
          <div className="text-left space-y-8 mb-12 lg:mb-0">
            <div className="space-y-2">
              <h2 className="font-bold text-foreground font-heading text-[clamp(1.75rem,3.5vw,2.5rem)] leading-tight">
                Trusted by 4,000+ Immigrant Families Across New York
              </h2>
              <p className="text-muted-foreground text-[clamp(1rem,3vw,1.25rem)]">
                Real experiences from clients who turned to {firmConfig.name} for guidance when it mattered most.
              </p>
            </div>

            <div className="flex flex-col items-start">
              <div className="flex flex-col items-center gap-6 rounded-3xl border border-border/70 bg-background/95 shadow-[0_28px_70px_rgba(15,23,42,0.18)] px-14 py-16 text-center max-w-[520px]">
                <Image src="/google-review-icon.png" alt="Google Reviews" width={128} height={128} className="h-32 w-auto object-contain" loading="lazy" />
                <div className="flex items-center gap-4">
                  <div className="flex items-center text-amber-400">
                    <Star className="w-8 h-8 fill-amber-400" />
                    <Star className="w-8 h-8 fill-amber-400" />
                    <Star className="w-8 h-8 fill-amber-400" />
                    <Star className="w-8 h-8 fill-amber-400" />
                    <StarHalf className="w-8 h-8 fill-amber-400" />
                  </div>
                  <p className="text-4xl font-bold text-foreground">{rating.toFixed(1)}/5.0</p>
                </div>
                <p className="text-base text-foreground/80">
                  <span className="font-semibold text-foreground">{reviewCount} verified {firmConfig.reviews.source}</span> from families and businesses served by our firm.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Scrolling Testimonials */}
          <div className="w-full overflow-hidden">
            <div className="flex justify-start gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] min-h-[700px] max-h-[800px] w-full">
              <TestimonialsColumn testimonials={firstColumn} duration={30} />
              <TestimonialsColumn testimonials={secondColumn} duration={35} />
              <TestimonialsColumn testimonials={thirdColumn} duration={32} />
              <TestimonialsColumn testimonials={fourthColumn} duration={34} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
