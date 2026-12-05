"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Shield, Award, Users, TrendingUp, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/Container";

const trustIndicators = [
  { icon: Shield, title: "SAIPA Registered", description: "South African Institute of Professional Accountants", accent: "primary" },
  { icon: Award, title: "SAICA Affiliated", description: "South African Institute of Chartered Accountants", accent: "accent" },
  { icon: Users, title: "SME Specialists", description: "Focused exclusively on small & medium enterprises", accent: "primary" },
  { icon: TrendingUp, title: "Growth Focused", description: "Helping businesses project and plan for growth", accent: "accent" },
  { icon: BookOpen, title: "Compliance Experts", description: "Companies Act, Income Tax Act, VAT expertise", accent: "primary" },
  { icon: CheckCircle2, title: "Free Consultation", description: "First consultation at no cost to you", accent: "accent" },
];

const accentBgClasses = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/10 text-accent",
};

const getAccentClass = (accent: string) => accentBgClasses[accent as keyof typeof accentBgClasses] || accentBgClasses.primary;

export default function TestimonialsSection() {
  return (
    <Section
      id="trust"
      ariaLabel="Why Choose Us"
      paddingY="xl"
      background="gradient"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="badge-accent">
          Why Choose Us
        </span>
        <h2 id="trust-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Trusted by SMEs Across South Africa
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Professional credentials, specialized expertise, and a commitment to your success.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {trustIndicators.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-6 rounded-2xl bg-background border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl shrink-0", getAccentClass(item.accent))}>
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm mt-1">{item.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}