"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Button } from "@relume_io/relume-ui";
import Link from "next/link";
import {
  FileText,
  Lightbulb,
  Calculator,
  Search,
  Building2,
  ArrowRight,
} from "lucide-react";
import { Section } from "@/components/Container";

interface Service {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  features: string[];
  href: string;
  accent: "primary" | "accent" | "secondary";
  iconBg: "primary" | "accent";
}

const services: Service[] = [
  {
    icon: FileText,
    title: "Financial Accounting",
    description: "Accounting solutions best suitable for you. From daily bookkeeping to annual financial statements.",
    features: ["Monthly Bookkeeping", "Annual Financial Statements", "Management Accounts", "Cash Flow Management"],
    href: "/services/financial-accounting",
    accent: "primary",
    iconBg: "primary",
  },
  {
    icon: Lightbulb,
    title: "Business Advisory",
    description: "Tailor made advice by giving ourselves time to learn your specific needs. Strategic guidance for growth.",
    features: ["Growth Strategy", "Business Planning", "Performance Analysis", "Risk Assessment"],
    href: "/services/business-advisory",
    accent: "accent",
    iconBg: "accent",
  },
  {
    icon: Calculator,
    title: "Income Tax",
    description: "Keeping your tax affairs in order. Comprehensive tax compliance and planning for individuals and businesses.",
    features: ["Tax Returns", "Tax Planning", "SARS Disputes", "VAT Returns"],
    href: "/services/income-tax",
    accent: "primary",
    iconBg: "primary",
  },
  {
    icon: Search,
    title: "Independent Review",
    description: "Not big enough for an audit but also not small enough for a compilation. Professional independent review services.",
    features: ["Financial Statement Reviews", "Compliance Checks", "Assurance Reports", "Regulatory Compliance"],
    href: "/services/independent-review",
    accent: "accent",
    iconBg: "accent",
  },
  {
    icon: Building2,
    title: "Corporate Secretarial",
    description: "Professional secretarial services ensuring your company meets all statutory requirements under the Companies Act.",
    features: ["CIPC Compliance", "Annual Returns", "Board Resolutions", "Share Register Maintenance"],
    href: "/services/corporate-secretarial",
    accent: "primary",
    iconBg: "accent",
  },
];

const accentClasses = {
  primary: "bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground",
  accent: "bg-accent/10 text-accent hover:bg-accent hover:text-accent-foreground",
  secondary: "bg-secondary/50 text-secondary-foreground hover:bg-secondary hover:text-secondary-foreground",
};

const accentDotClasses = {
  primary: "bg-primary",
  accent: "bg-accent",
  secondary: "bg-secondary-foreground",
};

const iconBgClasses = {
  primary: "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground",
  accent: "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground",
};

export default function ServicesSection() {
  return (
    <Section
      id="services"
      ariaLabel="Our Services"
      paddingY="xl"
      background="gradient"
      className="relative"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="badge">
          Our Services
        </span>
        <h2 id="services-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Accounting Services We Serve
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Comprehensive financial solutions designed specifically for SMEs. We handle the numbers so you can focus on growth.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {services.map((service, index) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative p-6 lg:p-8 rounded-2xl border border-border bg-background hover:border-primary/50 hover:shadow-xl transition-all duration-300"
          >
            <div className={cn(
              "flex h-14 w-14 items-center justify-center rounded-xl mb-6 group-hover:text-primary-foreground transition-colors",
              iconBgClasses[service.iconBg]
            )}>
              <service.icon className="h-7 w-7" aria-hidden="true" />
            </div>

            <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

            <ul className="space-y-3 mb-8" role="list">
              {service.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className={cn("h-1.5 w-1.5 rounded-full", accentDotClasses[service.accent])} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Link href={service.href} className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors group">
              Read more
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </motion.article>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center lg:col-span-3"
        >
          <Link href="/contact">
            <Button size="primary" variant="secondary" className="gap-2">
              Book Free Consultation
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </Section>
  );
}