"use client";

import type { FC } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export interface TestimonialItem {
  text: string;
  image: string;
  name: string;
  role?: string;
}

interface TestimonialsColumnProps {
  className?: string;
  testimonials: TestimonialItem[];
  duration?: number;
}

export const TestimonialsColumn: FC<TestimonialsColumnProps> = ({
  className,
  testimonials,
  duration = 16,
}) => {
  return (
    <div className={className}>
      <motion.div
        animate={{ translateY: "-50%" }}
        transition={{ duration, repeat: Infinity, ease: "linear", repeatType: "loop" }}
        className="flex flex-col gap-6 pb-6"
      >
        {[...new Array(2)].map((_, repeatIndex) => (
          <div key={repeatIndex} className="flex flex-col gap-6">
            {testimonials.map(({ text, image, name, role }, testimonialIndex) => (
              <div
                key={`${name}-${testimonialIndex}-${repeatIndex}`}
                className="w-[340px] flex-shrink-0 rounded-3xl border border-border/70 bg-background/95 p-10 shadow-lg shadow-primary/10"
              >
                <p className="text-base leading-relaxed text-foreground/90">&ldquo;{text}&rdquo;</p>
                <div className="mt-6 flex items-center gap-3">
                  <Image
                    width={48}
                    height={48}
                    src={image}
                    alt={name}
                    className="h-12 w-12 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="font-semibold tracking-tight text-foreground text-base">{name}</span>
                    {role ? (
                      <span className="text-sm uppercase tracking-[0.25em] text-muted-foreground">{role}</span>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};
