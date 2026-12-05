"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Button } from "@relume_io/relume-ui";
import Link from "next/link";
import {
  Target,
  Lightbulb,
  Users,
  Heart,
  Globe,
  Check,
  ArrowRight,
  Shield,
  TrendingUp,
  BookOpen,
  Award,
  Search,
} from "lucide-react";
import { Section } from "@/components/Container";

const values = [
  {
    icon: Heart,
    title: "Honesty",
    description:
      "We believe in transparent communication and honest advice. Your trust is our most valuable asset.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description:
      "We uphold the highest ethical standards in all our dealings. We do what's right, not what's easy.",
  },
  {
    icon: Award,
    title: "Professionalism",
    description:
      "Our team maintains the highest professional standards. SAIPA and SAICA registered practitioners.",
  },
  {
    icon: Award,
    title: "Excellency",
    description:
      "We strive for excellence in every engagement. Continuous improvement drives everything we do.",
  },
];

const objectives = [
  {
    icon: Target,
    title: "Most Efficient SME Adviser",
    description:
      "To be the most efficient and reliable SME adviser in South Africa.",
  },
  {
    icon: Lightbulb,
    title: "Simplify Reporting Standards",
    description:
      "To simplify complex reporting standards to the SME for better understanding.",
  },
  {
    icon: BookOpen,
    title: "Educate on Compliance",
    description:
      "To educate the SME on the importance of statutory compliance.",
  },
  {
    icon: TrendingUp,
    title: "Project Business Growth",
    description:
      "To assist the SME in projecting and planning for business growth.",
  },
  {
    icon: Search,
    title: "Identify Optimization Areas",
    description:
      "To identify business areas that need repurposing for optimum results.",
  },
];

const stats = [
  { value: "10+", label: "Years Experience", icon: "accent" },
  { value: "500+", label: "SMEs Served", icon: "primary" },
  { value: "2", label: "Professional Bodies", icon: "accent" },
  { value: "100%", label: "Client Focus", icon: "primary" },
];

const iconBgClasses = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/10 text-accent",
};

export default function AboutSection() {
  return (
    <Section
      id="about"
      ariaLabel="About Moagi Consulting"
      paddingY="xl"
      background="gradient"
    >
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="badge">About Moagi Consulting</span>
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-6"
          >
            Empowering SMEs Through Financial Excellence
          </h2>
          <div className="space-y-4 text-lg text-muted-foreground">
            <p>
              Moagi Consulting is a professional accountants and business
              advisory practice, formed by visionary professionals. We are
              qualified accountants holding memberships with large accounting
              professional bodies (SAIPA and SAICA).
            </p>
            <p>
              We aim to contribute largely to the SME sector focusing on
              strategies for growth, proper record keeping, compliance with
              relevant laws (Companies Act, Income Tax Act, VAT, etc.), and
              good corporate governance principles relevant for small and
              medium size enterprises.
            </p>
            <p>
              The greatest value we can give to your business is by
              simplifying financial reporting complexities and helping you
              solve statutory compliance challenges to allow for stress-free
              business operation.
            </p>
          </div>
          <Link href="/about" className="mt-8 inline-block">
            <Button variant="secondary" size="primary" className="gap-2">
              Learn More About Us
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-2"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="p-6 rounded-2xl bg-background border border-border text-center hover:border-primary/50 transition-colors"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl mx-auto mb-3",
                  iconBgClasses[stat.icon as keyof typeof iconBgClasses],
                )}
              >
                {stat.icon === "primary" ? (
                  <TrendingUp className="h-6 w-6" />
                ) : (
                  <Target className="h-6 w-6" />
                )}
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-20"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8">
              Our Core Values
            </h3>
            <div className="space-y-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-background border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                    <value.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    {value.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8">
              Our Objectives
            </h3>
            <div className="space-y-6">
              {objectives.map((objective, index) => (
                <motion.div
                  key={objective.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-background border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-4">
                    <objective.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    {objective.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {objective.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}