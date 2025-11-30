import { Metadata } from "next";
import { firmConfig } from "@/config";

import { ContactHero } from "@/components/sections/contact-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Testimonials } from "@/components/sections/testimonials";

export const metadata: Metadata = {
  title: `Contact | ${firmConfig.name}`,
  description: `Connect with ${firmConfig.name} for immigration consultations. Call ${firmConfig.phoneFormatted}, email ${firmConfig.email}, or schedule your consultation today.`,
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <CtaBand />
      <Testimonials variant="muted" />
    </>
  );
}
