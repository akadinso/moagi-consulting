"use client";

import Link from "next/link";
import { Mail, Globe, ArrowRight, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const LinkedInIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="h-5 w-5"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const footerLinks = {
  services: [
    { label: "Financial Accounting", href: "/services/financial-accounting" },
    { label: "Business Advisory", href: "/services/business-advisory" },
    { label: "Income Tax", href: "/services/income-tax" },
    { label: "Independent Review", href: "/services/independent-review" },
    { label: "Corporate Secretarial", href: "/services/corporate-secretarial" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Objectives", href: "/about#objectives" },
    { label: "Core Values", href: "/about#values" },
  ],
  resources: [
    { label: "Contact Us", href: "/contact" },
    { label: "Book Consultation", href: "/contact#book-call" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const socialLinks = [
  {
    icon: LinkedInIcon,
    href: "https://linkedin.com/company/moagi-consulting",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:info@moagiconsulting.co.za", label: "Email" },
  { icon: Globe, href: "https://moagiconsulting.co.za", label: "Website" },
];

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer
      className="w-full bg-muted/50 border-t border-border relative"
      role="contentinfo"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-accent to-transparent" />

      <div className="max-w-full mx-auto px-25 py-16 lg:pt-20 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          <div className="lg:col-span-2 space-y-6">
            <Link
              href="/"
              className="flex items-center gap-2"
              aria-label="Moagi Consulting Home"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <span className="text-xl font-bold">M</span>
              </div>
              <span className="font-semibold text-lg text-foreground">
                Moagi Consulting
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              SIMPLIFYING, SOLVING, OPTIMIZING — Professional accountants and
              tax practitioners serving SMEs since 2013. SAIPA & SAICA
              registered.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full bg-background border border-border",
                    "text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors",
                  )}
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <nav className="lg:col-span-1" aria-label="Services">
            <h3 className="font-semibold text-foreground mb-4">Services</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-1" aria-label="Company">
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-1" aria-label="Resources">
            <h3 className="font-semibold text-foreground mb-4">Resources</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="border-t border-border pt-12">
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <div className="p-6 rounded-2xl bg-background border border-border">
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Physical Address
              </h4>
              <address className="not-italic text-sm text-muted-foreground whitespace-pre-line">
                490 Thamane Street Motsamai Section Katlehong, 1431 South Africa
              </address>
            </div>

            <div className="p-6 rounded-2xl bg-background border border-border">
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Phone className="h-5 w-5 text-accent" />
                Contact Numbers
              </h4>
              <div className="text-sm text-muted-foreground space-y-2">
                <a
                  href="tel:+27119092559"
                  className="hover:text-primary transition-colors block"
                >
                  011 909 2559
                </a>
                <a
                  href="tel:+27813258925"
                  className="hover:text-primary transition-colors block"
                >
                  081 325 8925
                </a>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-background border border-border">
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                Email
              </h4>
              <a
                href="mailto:info@moagiconsulting.co.za"
                className="text-sm text-muted-foreground hover:text-primary transition-colors block"
              >
                info@moagiconsulting.co.za
              </a>
            </div>
          </div>

          <div className="pt-8 border-t border-border">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                &copy; {currentYear} Moagi Consulting. All rights reserved.
              </p>
              <p className="text-xs text-muted-foreground">
                Professional Accountants & Tax Practitioners • SAIPA & SAICA
                Registered
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
