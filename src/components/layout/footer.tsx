import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#f5f6f7]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] items-start">
          {/* Column 1: Firm Info */}
          <div className="space-y-8 pr-8 lg:pr-16">
            <div className="max-w-2xl">
              <Image
                src="/logo.png"
                alt="The Law Office of Perham Makabi"
                width={640}
                height={220}
                className="w-full h-auto"
                priority
              />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Guiding New York&apos;s immigrant community through every step of the immigration journey with trusted, strategic counsel tailored to each family&apos;s future.
            </p>
            <div className="pt-2" />
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-foreground font-heading uppercase tracking-[0.2em]">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/consultation"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Request A Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Practice Areas */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-foreground font-heading uppercase tracking-[0.2em]">
              Practice Areas
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/services/deportation-defense"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Deportation Defense
                </Link>
              </li>
              <li>
                <Link
                  href="/services/citizenship"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  U.S. Citizenship
                </Link>
              </li>
              <li>
                <Link
                  href="/services/green-card"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors text-base"
                >
                  Permanent Residency (Green Card)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/business-immigration"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Business Immigration
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Accreditations */}
          <div className="flex flex-col gap-6 items-start lg:items-start">
            <div className="flex flex-col gap-4">
              <Link
                href="tel:718-261-6870"
                className="flex items-center gap-3 text-base font-semibold text-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>718-261-6870</span>
              </Link>
              <Link
                href="mailto:info@makabilaw.com"
                className="flex items-center gap-3 text-base font-semibold text-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-5 w-5" />
                <span>info@makabilaw.com</span>
              </Link>
              <Link
                href="https://maps.app.goo.gl/8EFA3rT9CkXz2epG8"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-base font-semibold text-foreground hover:text-primary transition-colors whitespace-nowrap"
              >
                <MapPin className="h-5 w-5" />
                <span className="whitespace-nowrap">80-15 Lefferts Blvd, Suite 1R, Kew Gardens, NY 11415</span>
              </Link>
            </div>
            <div className="flex items-center gap-6 lg:gap-8">
              <Image
                src="/aila-footer-logo.png"
                alt="AILA Member"
                width={200}
                height={80}
                className="h-16 w-auto"
              />
              <Image
                src="/brandeis-footer-logo.png"
                alt="Brandeis Association"
                width={140}
                height={60}
                className="h-10 w-auto"
              />
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p className="font-semibold text-primary">© 2025 The Law Office of Perham Makabi</p>
        </div>
      </div>
    </footer>
  );
}

