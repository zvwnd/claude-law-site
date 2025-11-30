"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { HoverButton } from "@/components/ui/hover-button";

const officeAddress = "80-15 Lefferts Blvd Suite 1R, Kew Gardens, NY 11415";

export function CtaBand() {
  return (
    <section
      id="contact-form"
      className="relative overflow-hidden bg-[#027f7d] text-accent-foreground pt-20 pb-0 scroll-mt-[220px]"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[320px] z-0"
        aria-hidden="true"
        style={{
          backgroundImage: "url(/wave-haikei-foot-blend.jpeg)",
          backgroundSize: "100% 100%",
          backgroundPosition: "center bottom",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#027f7d] via-[#027f7d] to-transparent opacity-70 pointer-events-none z-0" aria-hidden="true" />
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pb-[160px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-6xl"
        >
          <div className="space-y-12">
            <div className="space-y-6 text-center">
              <h2 className="text-4xl md:text-5xl font-bold font-heading">
                Ready to Get Legal Help?
              </h2>
              <p className="text-xl md:text-2xl text-accent-foreground/90 whitespace-normal sm:whitespace-nowrap">
                Schedule a consultation to navigate your legal challenges with confidence today!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="text-base"
                >
                  <Link href="/contact" className="flex items-center gap-3">
                    <Image
                      src="/green-phone-icon.png"
                      alt="Phone"
                      width={28}
                      height={28}
                      className="w-7 h-7"
                    />
                    Call Us Today!
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="text-base bg-accent-foreground/15 border-accent-foreground/30 text-accent-foreground hover:bg-accent-foreground/25"
                >
                  <Link href="/practice-areas">Learn More</Link>
                </Button>
              </div>
            </div>

            <div className="grid gap-10 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:items-stretch">
              <div className="space-y-8">
                <div className="relative overflow-hidden rounded-3xl border border-accent-foreground/25 bg-accent-foreground/15 shadow-[0_18px_45px_rgba(15,23,42,0.16)] pb-24">
                  <iframe
                    title="Office location map"
                    src="https://www.google.com/maps?q=80-15+Lefferts+Blvd+Suite+1R,+Kew+Gardens,+NY+11415&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block w-full h-[280px] sm:h-[340px] lg:h-[380px] border-0"
                  />
                  <div className="pointer-events-none absolute inset-x-5 bottom-3 rounded-2xl bg-accent-foreground px-6 py-3.5 text-accent shadow-xl backdrop-blur-sm">
                    <div className="absolute inset-0 border border-white/10 rounded-2xl" aria-hidden="true" />
                    <p className="text-sm uppercase tracking-[0.25em] text-accent/70">Visit Us</p>
                    <p className="mt-1 text-base font-semibold leading-tight">{officeAddress}</p>
                  </div>
                </div>

                <div className="rounded-3xl border border-accent-foreground/15 bg-accent-foreground/10 shadow-[0_14px_35px_rgba(15,23,42,0.14)] px-8 py-8 space-y-4">
                  <h4 className="text-2xl font-heading font-bold text-accent-foreground text-center lg:text-left">Office Hours</h4>
                  <p className="text-sm uppercase tracking-[0.25em] text-accent-foreground/70 text-center lg:text-left">
                    We&apos;re here when you need us
                  </p>
                  <div className="grid grid-cols-1 gap-2 text-accent-foreground/90 text-base">
                    <div className="flex items-center justify-between"><span>Monday</span><span>9 AM–5 PM</span></div>
                    <div className="flex items-center justify-between"><span>Tuesday</span><span>9 AM–5 PM</span></div>
                    <div className="flex items-center justify-between"><span>Wednesday</span><span>9 AM–5 PM</span></div>
                    <div className="flex items-center justify-between"><span>Thursday</span><span>9 AM–5 PM</span></div>
                    <div className="flex items-center justify-between"><span>Friday</span><span>9 AM–4:30 PM</span></div>
                    <div className="flex items-center justify-between text-accent-foreground/70"><span>Saturday</span><span>Closed</span></div>
                    <div className="flex items-center justify-between text-accent-foreground/70"><span>Sunday</span><span>Closed</span></div>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-3xl border border-accent-foreground/20 bg-accent-foreground/10 shadow-[0_24px_60px_rgba(15,23,42,0.18)] backdrop-blur flex flex-col lg:h-full">
                <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                  <div className="absolute -top-20 -left-20 h-48 w-48 rounded-full bg-primary/25 blur-3xl" />
                  <div className="absolute bottom-[-40px] right-[-30px] h-56 w-56 rounded-full bg-accent-foreground/15 blur-3xl" />
                </div>

                <form className="relative z-10 flex h-full flex-col px-8 py-10 sm:px-12 sm:py-14">
                <div className="text-center sm:text-left mb-10">
                  <h3 className="text-3xl sm:text-4xl font-heading font-bold text-accent-foreground">
                    Contact Us Today!
                  </h3>
                </div>

                <div className="grid gap-8 sm:grid-cols-2">
                  <div className="space-y-3">
                    <label className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-foreground/80">
                      First Name
                    </label>
                    <Input
                      type="text"
                      placeholder="Enter first name"
                      className="bg-white/85 border-accent-foreground/20 text-accent-foreground py-4 text-lg focus-visible:ring-primary/50"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-foreground/80">
                      Last Name
                    </label>
                    <Input
                      type="text"
                      placeholder="Enter last name"
                      className="bg-white/85 border-accent-foreground/20 text-accent-foreground py-4 text-lg focus-visible:ring-primary/50"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-foreground/80">
                      Phone Number
                    </label>
                    <Input
                      type="tel"
                      placeholder="(718) 261-6870"
                      className="bg-white/85 border-accent-foreground/20 text-accent-foreground py-4 text-lg focus-visible:ring-primary/50"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-foreground/80">
                      E-Mail
                    </label>
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      className="bg-white/85 border-accent-foreground/20 text-accent-foreground py-4 text-lg focus-visible:ring-primary/50"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-foreground/80">
                      Primary Language
                    </label>
                    <Input
                      type="text"
                      placeholder="English"
                      className="bg-white/85 border-accent-foreground/20 text-accent-foreground py-4 text-lg focus-visible:ring-primary/50"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-foreground/80">
                      Secondary Language
                    </label>
                    <Input
                      type="text"
                      placeholder="Spanish"
                      className="bg-white/85 border-accent-foreground/20 text-accent-foreground py-4 text-lg focus-visible:ring-primary/50"
                    />
                  </div>
                  <div className="space-y-3 sm:col-span-2">
                    <label className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-foreground/80">
                      Message
                    </label>
                    <Textarea
                      placeholder="Share details about your immigration goals or legal needs..."
                      className="min-h-[260px] bg-white/85 border-accent-foreground/20 text-accent-foreground text-lg leading-relaxed focus-visible:ring-primary/50"
                    />
                  </div>
                </div>

                <div className="mt-auto flex justify-center pt-10">
                  <HoverButton
                    className="px-12 py-4 text-lg font-semibold rounded-xl border border-accent-foreground/30"
                    backgroundColor="#ffffff"
                    glowColor="rgba(20, 184, 166, 0.4)"
                    textColor="#164a9c"
                    hoverTextColor="#0f3c80"
                  >
                    Submit Message
                  </HoverButton>
                </div>
                </form>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

