"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@relume_io/relume-ui";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Section } from "@/components/Container";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  role: string;
  service: string;
  message: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  company?: string;
  message?: string;
}

const services = [
  "Financial Accounting",
  "Business Advisory",
  "Income Tax",
  "Independent Review",
  "Corporate Secretarial",
  "Other",
];

const contactInfo = [
  { icon: Mail, title: "Email Us", value: "info@moagiconsulting.co.za", href: "mailto:info@moagiconsulting.co.za", accent: "primary" },
  { icon: Phone, title: "Call Us", value: "011 909 2559", href: "tel:+27119092559", accent: "accent" },
  { icon: Phone, title: "Mobile", value: "081 325 8925", href: "tel:+27813258925", accent: "primary" },
  { icon: MapPin, title: "Visit Us", value: "490 Thamane Street, Motsamai Section, Katlehong, 1431", href: "#", accent: "accent" },
  { icon: Clock, title: "Business Hours", value: "Mon–Fri, 8:00–17:00", href: "#", accent: "primary" },
];

const accentBgClasses = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/10 text-accent",
};

const getAccentClass = (accent: string) => accentBgClasses[accent as keyof typeof accentBgClasses] || accentBgClasses.primary;

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    role: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email format";
    if (!formData.company.trim()) newErrors.company = "Company is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    else if (formData.message.trim().length < 20) newErrors.message = "Message must be at least 20 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitStatus("success");
      setFormData({ firstName: "", lastName: "", email: "", company: "", role: "", service: "", message: "" });
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <Section
      id="contact"
      ariaLabel="Contact Us"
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
            Get in Touch
          </span>
          <h2 id="contact-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Contact Us Today
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            First Time Free Consultation. Ready to simplify your financial reporting and solve compliance challenges?
            Tell us about your needs and we'll connect you with the right expert.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 space-y-8"
          >
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.title + index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4 p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors"
                >
                  <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl shrink-0", getAccentClass(item.accent))}>
                    <item.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{item.title}</p>
                    <a href={item.href} className="text-muted-foreground hover:text-primary transition-colors mt-1 block whitespace-pre-line">{item.value}</a>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 rounded-2xl bg-primary text-primary-foreground relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/80" />
              <div className="relative z-10">
                <h3 className="text-xl font-semibold mb-2">First Time Free Consultation</h3>
                <p className="text-primary-foreground/80 mb-6">Book a 30-minute discovery call with our qualified accountants — no obligation, just valuable insights.</p>
                <Link href="/contact#book-call" className="w-full block">
                  <Button variant="secondary" size="primary" className="w-full gap-2">
                    Schedule a Call
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSubmit} className="bg-background border border-border rounded-2xl p-6 lg:p-8" noValidate>
              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-700 flex items-center gap-3"
                  role="alert"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <div>
                    <p className="font-medium">Thank you for reaching out!</p>
                    <p className="text-sm">We'll respond within 24 hours to schedule your free consultation.</p>
                  </div>
                </motion.div>
              )}

              {submitStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive flex items-center gap-3"
                  role="alert"
                >
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <p>Something went wrong. Please try again or call us directly at 011 909 2559.</p>
                </motion.div>
              )}

              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                    First Name <span className="text-primary" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors",
                      errors.firstName && "border-destructive focus:border-destructive focus:ring-destructive/20"
                    )}
                    aria-invalid={errors.firstName ? "true" : "false"}
                    aria-describedby={errors.firstName ? "firstName-error" : undefined}
                    disabled={isSubmitting}
                  />
                  {errors.firstName && (
                    <p id="firstName-error" className="mt-1 text-sm text-destructive" role="alert">{errors.firstName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                    Last Name <span className="text-primary" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors",
                      errors.lastName && "border-destructive focus:border-destructive focus:ring-destructive/20"
                    )}
                    aria-invalid={errors.lastName ? "true" : "false"}
                    aria-describedby={errors.lastName ? "lastName-error" : undefined}
                    disabled={isSubmitting}
                  />
                  {errors.lastName && (
                    <p id="lastName-error" className="mt-1 text-sm text-destructive" role="alert">{errors.lastName}</p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email <span className="text-primary" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors",
                      errors.email && "border-destructive focus:border-destructive focus:ring-destructive/20"
                    )}
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-sm text-destructive" role="alert">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                    Company <span className="text-primary" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors",
                      errors.company && "border-destructive focus:border-destructive focus:ring-destructive/20"
                    )}
                    aria-invalid={errors.company ? "true" : "false"}
                    aria-describedby={errors.company ? "company-error" : undefined}
                    disabled={isSubmitting}
                  />
                  {errors.company && (
                    <p id="company-error" className="mt-1 text-sm text-destructive" role="alert">{errors.company}</p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-foreground mb-2">
                    Your Role
                  </label>
                  <input
                    type="text"
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    placeholder="e.g., Business Owner, Financial Manager"
                    className="w-full px-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                    Service Needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors appearance-none bg-no-repeat bg-right pr-10"
                    style={{ backgroundImage: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e\")", backgroundPosition: "right 0.5rem center", backgroundSize: "1.5em 1.5em" }}
                    disabled={isSubmitting}
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about your business, challenges, and how we can help..."
                  className={cn(
                    "w-full px-4 py-3 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-y min-h-[120px]",
                    errors.message && "border-destructive focus:border-destructive focus:ring-destructive/20"
                  )}
                  aria-invalid={errors.message ? "true" : "false"}
                  aria-describedby={errors.message ? "message-error" : "message-hint"}
                  disabled={isSubmitting}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-1 text-sm text-destructive" role="alert">{errors.message}</p>
                ) : (
                  <p id="message-hint" className="mt-1 text-sm text-muted-foreground">Minimum 20 characters</p>
                )}
              </div>

              <Button type="submit" size="primary" className="w-full sm:w-auto gap-2" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </Button>

              <p className="mt-4 text-xs text-muted-foreground text-center">
                By submitting, you agree to our <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a> and <a href="/terms" className="text-primary hover:underline">Terms of Service</a>.
              </p>
            </form>
          </motion.div>
        </div>
      </Section>
  );
}