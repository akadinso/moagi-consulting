import ContactHero from "@/components/ContactHero";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact Us | Moagi Consulting",
  description: "Contact Moagi Consulting for professional accounting services. 490 Thamane Street, Motsamai Section, Katlehong, 1431. Call 011 909 2559 or 081 325 8925. Email info@moagiconsulting.co.za. Free first consultation.",
  keywords: ["contact Moagi Consulting", "accounting firm contact", "Katlehong accountants", "book consultation", "tax practitioners"],
  authors: [{ name: "Moagi Consulting" }],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://moagiconsulting.co.za/contact",
    siteName: "Moagi Consulting",
    title: "Contact Us | Moagi Consulting",
    description: "Contact Moagi Consulting for professional accounting services. Free first consultation. SAIPA & SAICA registered.",
    images: ["/og-contact.jpg"],
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <main className="flex-1">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}