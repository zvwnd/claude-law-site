import { Metadata } from "next";

import { ContactHero } from "@/components/sections/contact-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Testimonials } from "@/components/sections/testimonials";

export const metadata: Metadata = {
  title: "Contact | Law Office of Perham Makabi",
  description:
    "Connect with the Law Office of Perham Makabi for immigration consultations in Queens, Nassau County, and NYC. Call, email, or schedule your consultation today.",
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

