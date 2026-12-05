"use client";

import { motion } from "framer-motion";
import { Shield, Award, Users, BookOpen, TrendingUp, Search, Heart } from "lucide-react";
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

import { Target, Lightbulb } from "lucide-react";

export default function AboutSection() {
  return (
    <>
      {/* Founder Section */}
      <Section
        id="founder"
        ariaLabel="Our Founder"
        paddingY="xl"
        background="none"
        className="pb-16"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Charles Moagi <span className="text-primary">(Founder)</span>
            </h2>
            <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary">Professional Accountant (SA)</span>
              <span className="px-3 py-1 rounded-full bg-accent/10 text-accent">Independent Reviewer (SA)</span>
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary">Registered Tax Practitioner</span>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Mr. Moagi is a member of the South African Institute of Professional Accountants. With solid experience in accounting, tax, auditing and financial management obtained initially as a trainee accountant in a firm of chartered accountants and worked his way up to completing his articles and becoming an audit manager.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Passionate about growth, he decided to make use of his skills in developing start-up enterprises and helping small businesses grow.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl border border-border p-8 bg-muted/30"
          >
            <h3 className="text-xl font-semibold text-foreground mb-4">Services We Provide</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We provide our clients with financial accounting, book-keeping, independent review, payroll, taxation services and business development &mdash; since 2013
            </p>
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
              <p className="text-sm text-muted-foreground">
                Moagi Consulting has been providing professional service since 2013 and has had great impact in the SME space.
              </p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Values & Objectives Section */}
      <Section
        id="about"
        ariaLabel="About Moagi Consulting"
        paddingY="xl"
        background="gradient"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="badge">Our Philosophy</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mt-4 mb-6">
            Core Values & Objectives
          </h2>
          <p className="text-lg text-muted-foreground">
            Professional credentials, specialized expertise, and a commitment to your success.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8">Core Values</h3>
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
                  <h4 className="text-lg font-semibold text-foreground mb-2">{value.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8">Our Objectives</h3>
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
                  <h4 className="text-lg font-semibold text-foreground mb-2">{objective.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{objective.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Stats Section */}
      <Section
        id="stats"
        ariaLabel="Our Statistics"
        paddingY="xl"
        background="none"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="p-6 rounded-2xl bg-background border border-border text-center hover:border-primary/50 transition-colors"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`
                  flex h-12 w-12 items-center justify-center rounded-xl mx-auto mb-3
                  ${iconBgClasses[stat.icon as keyof typeof iconBgClasses]}
                `}
              >
                {stat.icon === "primary" ? (
                  <TrendingUp className="h-6 w-6" />
                ) : (
                  <Target className="h-6 w-6" />
                )}
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </Section>
    </>
  );
}