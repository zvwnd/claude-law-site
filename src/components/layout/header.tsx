"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { firmConfig } from "@/config";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState<"en" | "es">("en");
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() ?? "";

  const languageLabel = language === "en" ? "ENG" : "SPN";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const servicesItems = [
    { label: "Overview of Services", href: "/services" },
    ...firmConfig.practiceAreas.map((area) => ({
      label: area.name,
      href: `/services/${area.slug}`,
    })),
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-lg bg-gradient-to-b from-white/65 via-white/45 to-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-0 sm:px-2 lg:pl-0 lg:pr-8 relative">
        {/* Top Row: Logo, Phone/Address, Language Toggle */}
        <div className="flex items-center justify-between gap-6 pt-10 pb-6">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center flex-shrink-0 py-0 absolute left-[-80px] lg:left-[-120px]"
            style={{ top: "8px" }}
          >
            <Image
              src={firmConfig.logo.main}
              alt={firmConfig.logo.alt}
              width={firmConfig.logo.width}
              height={firmConfig.logo.height}
              className="h-36 w-auto"
              priority
            />
          </Link>

          {/* CTA Button and Address */}
          <div
            className="hidden lg:flex items-start gap-6 flex-shrink-0 -mt-2 ml-auto"
            style={{ marginRight: "-110px" }}
          >
            <div className="inline-flex flex-col items-stretch">
              <Button asChild className="text-3xl font-bold px-5 py-4 h-auto whitespace-nowrap">
                <Link href={`tel:${firmConfig.phone}`} className="flex items-center justify-center gap-3 font-bold">
                  <Image
                    src="/phone-icon.png"
                    alt="Phone"
                    width={48}
                    height={48}
                    className="w-12 h-12"
                  />
                  <span>{firmConfig.phoneFormatted}</span>
                </Link>
              </Button>
              <div className="text-foreground mt-1 leading-tight px-3 text-center">
                <div className="whitespace-nowrap text-xs font-bold" style={{ fontSize: '0.95rem', letterSpacing: '0.16em', fontWeight: 700 }}>
                  {firmConfig.address.street}{firmConfig.address.suite ? `, ${firmConfig.address.suite}` : ''}
                </div>
                <div className="whitespace-nowrap text-xs font-bold mt-0.5" style={{ fontSize: '0.95rem', letterSpacing: '0.16em', fontWeight: 700 }}>
                  {firmConfig.address.city}, {firmConfig.address.state} {firmConfig.address.zip}
                </div>
              </div>
            </div>

            {/* Language Toggle */}
            <div className="relative group mt-1.5 -ml-2 translate-x-2"
              style={{ marginLeft: "12px" }}
            >
              <button
                className="p-2 rounded-full hover:bg-muted/80 transition-colors"
                aria-label="Select language"
              >
                <span className="flex items-center">
                  <Image
                    src={language === "en" ? "/united-states.png" : "/spain.png"}
                    alt={language === "en" ? "English" : "Español"}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full border border-white/60 object-contain relative z-10"
                  />
                  <span className="-ml-8 pl-10 pr-4 py-1 text-sm font-semibold text-foreground/90 bg-white/90 rounded-full shadow-sm relative -z-0">
                    {languageLabel}
                  </span>
                </span>
              </button>
              <div className="absolute right-0 top-full mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 bg-background border rounded-md shadow-lg p-1 min-w-[60px]">
                <button
                  onClick={() => setLanguage("en")}
                  className="w-full px-3 py-2 hover:bg-muted rounded-md flex items-center justify-center transition-colors"
                >
                  <Image
                    src="/united-states.png"
                    alt="English"
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full border border-muted object-contain relative z-10"
                  />
                  <span className="-ml-7 pl-9 pr-3 py-1 text-sm font-semibold text-foreground/80 bg-muted/70 rounded-full relative -z-0">
                    ENG
                  </span>
                </button>
                <button
                  onClick={() => setLanguage("es")}
                  className="w-full px-3 py-2 hover:bg-muted rounded-md flex items-center justify-center transition-colors"
                >
                  <Image
                    src="/spain.png"
                    alt="Español"
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full border border-muted object-contain relative z-10"
                  />
                  <span className="-ml-7 pl-9 pr-3 py-1 text-sm font-semibold text-foreground/80 bg-muted/70 rounded-full relative -z-0">
                    SPN
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden flex-shrink-0"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* Bottom Row: Navigation Links - Full Width */}
      <nav className="hidden lg:flex items-center justify-center w-full py-4 -mt-2 transition-colors duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-8">
          <Link
            href="/"
            className={`text-2xl font-extrabold tracking-wide text-white transition-all px-4 py-2 rounded-full border border-white/20 whitespace-nowrap shadow-[0_1px_10px_rgba(0,0,0,0.12)] ${scrolled ? "bg-slate-950/60 hover:bg-slate-900/80" : "bg-slate-900/18 hover:bg-white/20"}`}
          >
            Home
          </Link>

            <DropdownMenu modal={false}>
              <DropdownMenuTrigger className={`flex items-center gap-2 text-2xl font-extrabold tracking-wide text-white transition-all px-4 py-2 rounded-full border border-white/20 outline-none focus:outline-none data-[state=open]:bg-white/20 shadow-[0_1px_10px_rgba(0,0,0,0.12)] ${scrolled ? "bg-slate-950/60 hover:bg-slate-900/80" : "bg-slate-900/18 hover:bg-white/20"}`}>
                Services
                <ChevronDown className="h-6 w-6" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-auto min-w-[22rem]">
                {servicesItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href}>
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

          <Link
            href="/about"
            className={`text-2xl font-extrabold tracking-wide text-white transition-all px-4 py-2 rounded-full border border-white/20 whitespace-nowrap shadow-[0_1px_10px_rgba(0,0,0,0.12)] ${scrolled ? "bg-slate-950/60 hover:bg-slate-900/80" : "bg-slate-900/18 hover:bg-white/20"}`}
          >
            About Us
          </Link>

          <Link
            href="/contact"
            className={`text-2xl font-extrabold tracking-wide text-white transition-all px-4 py-2 rounded-full border border-white/20 whitespace-nowrap shadow-[0_1px_10px_rgba(0,0,0,0.12)] ${scrolled ? "bg-slate-950/60 hover:bg-slate-900/80" : "bg-slate-900/18 hover:bg-white/20"}`}
          >
            Contact Us
          </Link>

          <Link
            href={
              pathname === "/contact"
                ? "#contact-form"
                : pathname === "/"
                ? "/#contact-form"
                : pathname === "/about"
                ? "/about#contact-form"
                : pathname === "/services"
                ? "/services#contact-form"
                : pathname.startsWith("/services/")
                ? `${pathname}#contact-form`
                : "/#contact-form"
            }
            className={`text-2xl font-extrabold tracking-wide text-white transition-all px-4 py-2 rounded-full border border-white/30 whitespace-nowrap shadow-[0_1px_12px_rgba(0,0,0,0.18)] ${scrolled ? "bg-[rgba(25,64,131,0.65)] hover:bg-[rgba(25,64,131,0.75)]" : "bg-[rgba(25,64,131,0.45)] hover:bg-[rgba(25,64,131,0.55)]"}`}
          >
            Request A Consultation
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 sm:px-6 lg:pl-0 lg:pr-8">
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t py-4">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>

              <div className="space-y-2">
                <div className="text-sm font-medium text-foreground">Services</div>
                <div className="pl-4 space-y-2">
                  {servicesItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/about"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>

              <Link
                href="/contact"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact Us
              </Link>

              <Link
                href={
                  pathname === "/contact"
                    ? "#contact-form"
                    : pathname === "/"
                    ? "/#contact-form"
                    : pathname === "/about"
                    ? "/about#contact-form"
                    : pathname === "/services"
                    ? "/services#contact-form"
                    : pathname.startsWith("/services/")
                    ? `${pathname}#contact-form`
                    : "/#contact-form"
                }
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Request A Consultation
              </Link>

              <Button asChild className="mt-4">
                <Link href={`tel:${firmConfig.phone}`} onClick={() => setIsMenuOpen(false)}>
                  {firmConfig.phoneFormatted}
                </Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
