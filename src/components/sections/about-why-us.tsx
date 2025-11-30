"use client";

import NextImage from "next/image";
import { ShieldCheck, Users2, FileCheck2 } from "lucide-react";

import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";

const highlights = [
  {
    title: "Decades Of Focused Experience",
    description:
      "Led by Attorney Perham Makabi, our team has spent more than 20 years litigating immigration matters in New York courts and agencies.",
    icon: ShieldCheck,
  },
  {
    title: "Full-Service, Bilingual Support",
    description:
      "From emergency bond hearings to business visas, we handle every case in-house while communicating in the languages our clients speak at home.",
    icon: Users2,
  },
  {
    title: "Meticulous Case Preparation",
    description:
      "We gather documentation, craft compelling narratives, and appear as many times as needed to ensure judges hear the full strength of your story.",
    icon: FileCheck2,
  },
];

const aboutImages = [
  { src: "/about us - team 2.jpg", alt: "Makabi team collaborating" },
  { src: "/about us - client.jpg", alt: "Makabi client celebration" },
  { src: "/about us - community.jpg", alt: "Makabi community outreach" },
];

export function AboutWhyUs() {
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

      <div className="relative z-10 container mx-auto px-4 sm:px-12 lg:px-24 xl:px-28 max-w-[2000px]">
        <div className="text-center max-w-[86rem] mx-auto space-y-6">
          <h2 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-heading font-bold text-foreground leading-tight text-balance">
            Why Choose Us?
          </h2>
          <p className="text-xl sm:text-[1.5rem] text-foreground/80 leading-relaxed text-center">
            <span className="whitespace-nowrap">Clients choose Makabi Law because we combine courtroom precision with personal understanding.</span>{" "}
            <span className="whitespace-nowrap">We stay close, communicate clearly, and chart a path that protects the people and goals that matter most to you.</span>
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {highlights.map(({ title, description, icon: Icon }, index) => (
            <div
              key={title}
              className="relative overflow-hidden rounded-[30px] border border-[#a1c7b6]/35 bg-gradient-to-br from-white/94 via-white to-[#f2faf7] shadow-[0_32px_70px_rgba(2,127,125,0.16)] px-10 py-12 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="absolute inset-0 border border-white/40 rounded-[30px] pointer-events-none" />
              <div
                className={`flex items-center justify-center h-16 w-16 rounded-2xl mb-8 mx-auto md:mx-0 shadow-[0_12px_24px_rgba(15,23,42,0.12)] ${
                  index === 0
                    ? "bg-[#0f3c80]/14 text-[#0f3c80]"
                    : index === 1
                    ? "bg-[#02807e]/14 text-[#02807e]"
                    : "bg-[#a1c7b6]/18 text-[#0f3c80]"
                }`}
              >
                <Icon className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground text-center md:text-left mb-4">{title}</h3>
              <p className="text-xl text-foreground/70 leading-relaxed text-center md:text-left">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 relative overflow-hidden py-2">
          <div className="flex items-center gap-6 w-max animate-why-us-scroll-forward will-change-transform">
            {[...aboutImages, ...aboutImages].map((item, index) => (
              <div
                key={`${item.src}-${index}`}
                className="relative overflow-hidden rounded-3xl border border-[#a1c7b6]/30 bg-white shadow-[0_24px_45px_rgba(15,23,42,0.12)] h-[340px] w-[380px] flex-shrink-0"
              >
                <NextImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 25vw, 80vw"
                  priority={index < 3}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes why-us-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-why-us-scroll-forward {
          animation: why-us-scroll-forward 28s linear infinite;
          mask-image: linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%);
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%);
        }
        @keyframes why-us-scroll-forward {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
}

