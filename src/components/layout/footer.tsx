import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { firmConfig } from "@/config";

export function Footer() {
  return (
    <footer className="bg-[#f5f6f7]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] items-start">
          {/* Column 1: Firm Info */}
          <div className="space-y-8 pr-8 lg:pr-16">
            <div className="max-w-2xl">
              <Image
                src={firmConfig.logo.main}
                alt={firmConfig.logo.alt}
                width={640}
                height={220}
                className="w-full h-auto"
                priority
              />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {firmConfig.tagline}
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
              {firmConfig.practiceAreas.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/services/${area.slug}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Accreditations */}
          <div className="flex flex-col gap-6 items-start lg:items-start">
            <div className="flex flex-col gap-4">
              <Link
                href={`tel:${firmConfig.phone}`}
                className="flex items-center gap-3 text-base font-semibold text-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>{firmConfig.phoneFormatted}</span>
              </Link>
              <Link
                href={`mailto:${firmConfig.email}`}
                className="flex items-center gap-3 text-base font-semibold text-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-5 w-5" />
                <span>{firmConfig.email}</span>
              </Link>
              <Link
                href={firmConfig.address.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-base font-semibold text-foreground hover:text-primary transition-colors whitespace-nowrap"
              >
                <MapPin className="h-5 w-5" />
                <span className="whitespace-nowrap">{firmConfig.address.full}</span>
              </Link>
            </div>
            {firmConfig.associations && firmConfig.associations.length > 0 && (
              <div className="flex items-center gap-6 lg:gap-8">
                {firmConfig.associations.map((assoc) => (
                  <Image
                    key={assoc.name}
                    src={assoc.logo}
                    alt={assoc.name}
                    width={200}
                    height={80}
                    className="h-16 w-auto"
                  />
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p className="font-semibold text-primary">© {new Date().getFullYear()} {firmConfig.legalName}</p>
        </div>
      </div>
    </footer>
  );
}

