"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Button } from "@relume_io/relume-ui";
import Link from "next/link";
import {
  Shield,
  Award,
  Users,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { Section } from "@/components/Container";

const credentials = [
  { icon: Shield, title: "SAIPA Registered", description: "South African Institute of Professional Accountants - Full membership ensuring professional standards.", accent: "primary" },
  { icon: Award, title: "SAICA Affiliated", description: "South African Institute of Chartered Accountants - Affiliated for enhanced credibility and expertise.", accent: "accent" },
  { icon: Users, title: "Professional Team", description: "Qualified accountants and tax practitioners with extensive SME sector experience.", accent: "primary" },
  { icon: BookOpen, title: "Continuous Learning", description: "Ongoing professional development to stay current with evolving regulations and standards.", accent: "accent" },
];

const accentBgClasses = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/10 text-accent",
};

const getAccentClass = (accent: string) => accentBgClasses[accent as keyof typeof accentBgClasses] || accentBgClasses.primary;

export default function TeamSection() {
  return (
    <Section
      id="team"
      ariaLabel="Our Team"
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
        <span className="badge">
          Professional Credentials
        </span>
        <h2 id="team-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Qualified Professionals You Can Trust
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Our team consists of qualified accountants holding memberships with SAIPA and SAICA, ensuring the highest professional standards.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {credentials.map((cred, index) => (
          <motion.div
            key={cred.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-6 rounded-2xl bg-background border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 text-center"
          >
            <div className={cn("mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl", getAccentClass(cred.accent))}>
              <cred.icon className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">{cred.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{cred.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-16 text-center"
      >
        <Link href="/about">
          <Button variant="secondary" size="primary" className="gap-2">
            Learn More About Our Practice
            <ArrowRight className="h-5 w-5" />
          </Button>
        </Link>
      </motion.div>
    </Section>
  );
}