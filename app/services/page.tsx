import ServicesHero from "@/components/ServicesHero";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Services | Moagi Consulting",
  description: "Professional accounting services for SMEs: Financial Accounting, Business Advisory, Income Tax, Independent Review, and Corporate Secretarial. SAIPA & SAICA registered.",
  keywords: ["financial accounting", "business advisory", "income tax", "independent review", "corporate secretarial", "SME accounting services", "SAIPA", "SAICA"],
  authors: [{ name: "Moagi Consulting" }],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://moagiconsulting.co.za/services",
    siteName: "Moagi Consulting",
    title: "Services | Moagi Consulting",
    description: "Professional accounting services for SMEs: Financial Accounting, Business Advisory, Income Tax, Independent Review, Corporate Secretarial.",
    images: ["/og-services.jpg"],
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <main className="flex-1">
        <ServicesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}