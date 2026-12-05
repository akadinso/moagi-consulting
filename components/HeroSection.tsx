"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Check,
  Shield,
  Building2,
  Users,
  TrendingUp,
  Target,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/hero.jpg"
          alt="Moagi Consulting team"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Professional gradient overlay - Navy to Gold */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/80 to-primary/60" />
        {/* Subtle gold accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0di00aC0ydjRoLTR2Mmg0djRoMnYtNGg0di0yaC00em0wLTMwVjBoLTJ2NGgtNHYyaDR2NGgyVjZoNHYtMkg2em0wIDMwdjQtSDR2NEgwdjJoNHY0aDJ2LTRoNHYtMkg2em0zMCAwdi00SDM0djRoLTR2Mmg0djRoMnYtNGg0di0yaC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-64 w-64 rounded-full bg-accent/5 blur-3xl -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="relative z-10 py-20 lg:py-32 px-25">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
              className="mb-8"
            >
              <div className="flex flex-wrap items-center justify-start gap-4 sm:gap-6 text-sm font-medium text-white/80">
                <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/20">
                  <Building2 className="h-4 w-4 text-accent" />
                  Accountants & Tax Practitioners
                </span>
                <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/20">
                  <Award className="h-4 w-4 text-accent" />
                  Since 2013
                </span>
                <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/20">
                  <Shield className="h-4 w-4 text-accent" />
                  SAIPA & SAICA Registered
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight mb-8"
            >
              Your Trusted Partner for
              <br />
              <span className="bg-gradient-to-r from-white via-accent to-white bg-clip-text text-transparent">
                SME Financial Success
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="text-lg sm:text-xl text-white/90 max-w-2xl leading-relaxed mb-10"
            >
              We simplify complex financial reporting, solve statutory
              compliance challenges, and optimize your business for growth.
              Professional accounting, tax, and advisory services tailored for
              small and medium enterprises.
            </motion.p>

            {/* Stats Bar - Clean horizontal layout */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="grid grid-cols-3 gap-4 sm:gap-6 mb-10"
            >
              <div className="p-4 sm:p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent mx-auto mb-3">
                  <Users className="h-6 w-6" />
                </div>
                <p className="font-bold text-white text-2xl sm:text-3xl">
                  500+
                </p>
                <p className="text-white/70 text-sm mt-1">SMEs Served</p>
              </div>
              <div className="p-4 sm:p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent mx-auto mb-3">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <p className="font-bold text-white text-2xl sm:text-3xl">10+</p>
                <p className="text-white/70 text-sm mt-1">Years Experience</p>
              </div>
              <div className="p-4 sm:p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent mx-auto mb-3">
                  <Target className="h-6 w-6" />
                </div>
                <p className="font-bold text-white text-2xl sm:text-3xl">
                  100%
                </p>
                <p className="text-white/70 text-sm mt-1">Client Focused</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-white text-primary font-semibold text-lg hover:bg-white/90 transition-all duration-300 shadow-xl hover:shadow-2xl w-full sm:w-auto"
              >
                Book Free Consultation
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-white/10 text-white font-semibold text-lg hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/20 w-full sm:w-auto"
              >
                Explore Services
              </Link>
            </motion.div>

            {/* Trust indicators - cleaner layout */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="mt-16 flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-white/70"
            >
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" />
                <span>SAIPA & SAICA Registered</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" />
                <span>10+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" />
                <span>Free Initial Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" />
                <span>SME Specialists</span>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Single Clean Image Card */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
            className="relative"
          >
            {/* Main Image Card */}
            <div className="relative rounded-3xl overflow-hidden shadow-3xl aspect-[4/3]">
              <Image
                src="/images/accountant-desk.jpg"
                alt="Moagi Consulting team working on financial solutions"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Subtle gradient overlay on image */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
              {/* Gold accent bottom border */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
            </div>

            {/* Single floating trust badge - bottom right */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
              className="absolute -bottom-6 -right-6 lg:-bottom-8 lg:-right-8 p-5 bg-white/95 backdrop-blur-md border border-white/30 rounded-2xl shadow-2xl max-w-xs"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <Shield className="h-7 w-7" />
                </div>
                <div>
                  <p className="font-bold text-foreground text-xl">
                    SAIPA & SAICA
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Registered Professionals
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          duration: 2,
          delay: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2 text-white/60">
          <span className="text-xs font-medium tracking-widest uppercase">
            Scroll to explore
          </span>
          <svg
            className="w-6 h-6 animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
