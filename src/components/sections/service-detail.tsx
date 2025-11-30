"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { type ReactNode } from "react";

import { HoverButton } from "@/components/ui/hover-button";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { firmConfig, palette } from "@/config";

type ServiceHeroProps = {
  title: string;
  subtitle: string;
  description: string;
};

export function ServiceHero({ title, subtitle, description }: ServiceHeroProps) {
  const handleScrollToForm = () => {
    if (typeof window !== "undefined") {
      const target = document.getElementById("contact-form");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.location.href = "#contact-form";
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
                {title}
              </h1>
              <p className="text-xl text-black max-w-[68rem] font-bold text-balance">{subtitle}</p>
              <p className="text-lg md:text-xl text-black leading-relaxed max-w-[68rem] text-balance">
                {description}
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

type ServiceOverviewProps = {
  eyebrow?: string;
  title: string;
  body: string;
  image: {
    src: string;
    alt: string;
  };
  reverse?: boolean;
  children?: ReactNode;
  titleClassName?: string;
  bodyClassName?: string;
  contentWidthClassName?: string;
  imageHeightClassName?: string;
  outerContainerClassName?: string;
  gridClassName?: string;
  imageContainerClassName?: string;
  withPattern?: boolean;
};

export function ServiceOverviewSplit({
  eyebrow,
  title,
  body,
  image,
  reverse,
  children,
  titleClassName,
  bodyClassName,
  contentWidthClassName,
  imageHeightClassName,
  outerContainerClassName,
  gridClassName,
  imageContainerClassName,
  withPattern = false,
}: ServiceOverviewProps) {
  return (
    <section className="relative overflow-hidden py-20 bg-white">
      {withPattern && (
        <>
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
        </>
      )}

      <div
        className={cn(
          "relative z-10 container mx-auto px-5 sm:px-8 lg:px-24 xl:px-28 max-w-[1680px]",
          outerContainerClassName,
        )}
      >
        <div
          className={cn(
            "grid gap-16 xl:gap-20 items-center",
            reverse
              ? "lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.25fr)]"
              : "lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1.1fr)]",
            gridClassName,
          )}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className={cn("space-y-8", contentWidthClassName, reverse ? "lg:order-2" : "")}
          >
            {eyebrow && (
              <p className="text-sm font-semibold uppercase tracking-[0.28em]" style={{ color: palette.accent }}>{eyebrow}</p>
            )}
            <h2
              className={cn(
                "text-3xl sm:text-4xl xl:text-[3rem] font-heading font-bold text-foreground leading-tight text-balance",
                titleClassName,
              )}
            >
              {title}
            </h2>
            <p className={cn("text-lg sm:text-xl text-foreground/80 leading-relaxed whitespace-pre-line", bodyClassName)}>{body}</p>
            {children}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={cn(
              "relative overflow-hidden rounded-[36px] border border-slate-200 shadow-[0_30px_60px_rgba(15,23,42,0.14)]",
              reverse ? "lg:order-1" : "",
              imageContainerClassName,
            )}
          >
            <div className={cn("relative", imageHeightClassName ?? "h-[420px] sm:h-[480px] lg:h-[560px]")}
            >
              <Image src={image.src} alt={image.alt} fill className="object-cover" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

type KeyStatisticHighlightProps = {
  icon?: ReactNode;
  label: string;
  description: string;
  source?: { text: string; href: string };
  accent?: "mint" | "navy" | "gold" | "slate";
};

export function KeyStatisticHighlight({ icon, label, description, source, accent = "mint" }: KeyStatisticHighlightProps) {
  const accentClasses = {
    mint: `border-[${palette.primary}]/15 bg-gradient-to-br from-white via-white to-[#dff1ea]/80`,
    navy: `border-[${palette.primary}]/20 bg-gradient-to-br from-white via-white to-[#dff1ea]/80`,
    gold: "border-[#b45309]/20 bg-gradient-to-br from-white via-white to-[#dff1ea]/80",
    slate: `border-[${palette.primary}]/15 bg-gradient-to-br from-white via-white to-[#dff1ea]/80`,
  } as const;

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-5 sm:px-10 lg:px-20">
        <div
          className={cn(
            "relative overflow-hidden rounded-[28px] border shadow-[0_22px_55px_rgba(15,23,42,0.12)] backdrop-blur-sm",
            accentClasses[accent],
          )}
        >
          <div
            className={cn(
              "absolute inset-x-0 top-0 h-1 bg-gradient-to-r",
              accent === "gold" && "from-[#b45309]/35 via-[#fbbf24]/40 to-[#b45309]/35",
              accent === "slate" && "from-[#334155]/25 via-[#94a3b8]/35 to-[#334155]/25",
            )}
            style={
              accent !== "gold" && accent !== "slate"
                ? {
                    backgroundImage: `linear-gradient(to right, ${palette.primary}59, ${palette.accentLight}66, ${palette.primary}59)`,
                  }
                : {}
            }
          />
          <div className="relative p-10 sm:p-12 lg:p-14 flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-5 max-w-3xl">
              <div className="flex items-center gap-3" style={{ color: palette.accent }}>
                {icon && (
                  <span
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/80 shadow-inner shadow-white/50"
                    style={{ color: palette.primary }}
                  >
                    {icon}
                  </span>
                )}
                <p className="text-sm font-semibold uppercase tracking-[0.32em]" style={{ color: `${palette.primary}cc` }}>
                  Key Statistic
                </p>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-foreground leading-snug text-balance">
                {label}
              </h3>
              <p className="text-lg text-foreground/75 leading-relaxed text-balance">{description}</p>
              {source && (
                <Link
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-semibold transition-colors underline-offset-4 hover:underline"
                  style={{ color: palette.primary }}
                >
                  View Source: {source.text}
                </Link>
              )}
            </div>
            <div className="rounded-2xl border border-white/60 bg-white/80 px-6 py-6 text-[#0f244d]/85 shadow-[0_16px_35px_rgba(15,23,42,0.12)] max-w-sm">
              <p className="text-base font-semibold uppercase tracking-[0.3em]" style={{ color: palette.primary }}>
                Need immediate help?
              </p>
              <p className="mt-3 text-[1.18rem] leading-relaxed">
                Call{" "}
                <a
                  href={`tel:${firmConfig.phone}`}
                  className="font-semibold transition-colors"
                  style={{ color: palette.accent }}
                >
                  {firmConfig.phoneFormatted}
                </a>{" "}
                or send us a message — our attorneys are ready to guide you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type ServiceLegalSectionProps = {
  title: string;
  intro: string;
  items: Array<{ title: string; description: string }>;
  background?: "white" | "muted";
};

export function ServiceLegalSection({ title, intro, items, background = "white" }: ServiceLegalSectionProps) {
  return (
    <section className={cn("py-24", background === "muted" ? "bg-[#f5f6f7]" : "bg-white")}>
      <div className="container mx-auto px-5 sm:px-10 lg:px-20">
        <div className="max-w-4xl space-y-6 text-center mx-auto">
          <p className="text-sm font-semibold uppercase tracking-[0.28em]" style={{ color: palette.primary }}>
            Legal Strategy Support
          </p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground leading-tight text-balance">{title}</h2>
          <p className="text-lg sm:text-xl text-foreground/75 leading-relaxed text-balance">{intro}</p>
        </div>

        <div className="mt-16 grid gap-8 md:gap-10 lg:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.title}
              className="h-full rounded-[32px] border bg-white/95 shadow-[0_24px_55px_rgba(15,23,42,0.1)] backdrop-blur-sm px-10 py-10 text-left"
              style={{ borderColor: `${palette.primary}26` }}
            >
              <h3 className="text-2xl font-semibold leading-snug" style={{ color: palette.primary }}>
                {item.title}
              </h3>
              <p className="mt-4 text-base sm:text-lg text-foreground/75 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type CtaFooterProps = {
  heading?: string;
  subheading?: string;
};

export function ServiceFinalCta({
  heading = "Facing removal? Let us defend your future.",
  subheading = "Our attorneys stand with clients across Queens, Nassau County, and New York City to challenge deportation orders and protect families.",
}: CtaFooterProps) {
  return (
    <section className="relative overflow-hidden py-16 bg-white">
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
      <div className="relative z-10 container mx-auto px-5 sm:px-10 lg:px-20">
        <div
          className="rounded-[32px] border bg-gradient-to-br from-[#f3fbf7] via-white to-[#dff1ea]/80 shadow-[0_28px_60px_rgba(15,23,42,0.14)] px-10 py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8"
          style={{ borderColor: `${palette.primary}26` }}
        >
          <div className="space-y-3 flex-1">
            <h3 className="text-[2.05rem] md:text-[2.25rem] font-heading font-semibold text-foreground leading-tight">{heading}</h3>
            <p className="text-[1.18rem] text-foreground/80 max-w-2xl">{subheading}</p>
          </div>
          <div className="flex flex-col gap-3 flex-shrink-0">
            <div className="flex flex-col gap-3 items-stretch sm:items-end">
            <HoverButton
              onClick={() => {
                const target = document.getElementById("contact-form");
                if (target) {
                  target.scrollIntoView({ behavior: "smooth", block: "start" });
                } else {
                  window.location.href = "/contact";
                }
              }}
              glowColor={palette.accentLight}
              backgroundColor={palette.primary}
              textColor="#ffffff"
              hoverTextColor="#e0f2ff"
              className="w-full sm:w-auto px-7 py-4 rounded-lg shadow-[0_16px_32px_rgba(31,58,104,0.35)] font-bold tracking-[0.08em]"
            >
              <span className="flex items-center gap-3 text-xl whitespace-nowrap">
                <Image
                  src="/phone-icon.png"
                  alt={`Call ${firmConfig.name}`}
                  width={40}
                  height={40}
                  className="w-9 h-9"
                />
                Call Today!
              </span>
            </HoverButton>
            <HoverButton
              onClick={() => {
                const target = document.getElementById("contact-form");
                if (target) {
                  target.scrollIntoView({ behavior: "smooth", block: "start" });
                } else {
                  window.location.href = "/contact";
                }
              }}
              glowColor={palette.accentLight}
              backgroundColor="#ffffff"
              textColor="#1f2937"
              hoverTextColor="#0f172a"
              className="w-full sm:w-auto px-7 py-4 rounded-lg shadow-[0_14px_28px_rgba(15,23,42,0.15)] font-bold tracking-[0.08em] border border-slate-200"
            >
              <span className="flex items-center gap-3 text-xl text-left">
                <Image
                  src="/file.svg"
                  alt="Send a Message"
                  width={36}
                  height={36}
                  className="w-8 h-8"
                />
                <span className="leading-tight">
                  <span className="block">Send Us</span>
                  <span className="block">a Message!</span>
                </span>
              </span>
            </HoverButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
