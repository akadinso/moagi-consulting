import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import TeamSection from "@/components/TeamSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata = {
  title:
    "Moagi Consulting | Professional Accountants & Tax Practitioners Since 2013",
  description:
    "Professional accountants and tax practitioners serving SMEs since 2013. Financial accounting, business advisory, income tax, independent review, and corporate secretarial services. SAIPA & SAICA registered. Free first consultation.",
  keywords: [
    "accountants",
    "tax practitioners",
    "SME accounting",
    "financial accounting",
    "business advisory",
    "income tax",
    "independent review",
    "corporate secretarial",
    "SAIPA",
    "SAICA",
    "Katlehong accountants",
    "Moagi Consulting",
  ],
  authors: [{ name: "Moagi Consulting" }],
  creator: "Moagi Consulting",
  publisher: "Moagi Consulting",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://moagiconsulting.co.za",
    siteName: "Moagi Consulting",
    title:
      "Moagi Consulting | Professional Accountants & Tax Practitioners Since 2013",
    description:
      "Professional accountants and tax practitioners serving SMEs since 2013. Free first consultation. SAIPA & SAICA registered.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Moagi Consulting - Professional Accountants & Tax Practitioners",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Moagi Consulting | Professional Accountants & Tax Practitioners",
    description:
      "Professional accountants and tax practitioners serving SMEs since 2013. SAIPA & SAICA registered.",
    images: ["/og-image.jpg"],
    creator: "@moagiconsulting",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen font-sans antialiased">
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <TeamSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
