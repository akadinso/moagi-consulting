import AboutHero from "@/components/AboutHero";
import AboutSection from "@/components/AboutSection";
import TeamSection from "@/components/TeamSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Us | Moagi Consulting",
  description: "Moagi Consulting is a professional accountants and business advisory practice, formed by visionary professionals. SAIPA & SAICA registered. Serving SMEs since 2013.",
  keywords: ["about Moagi Consulting", "accounting firm history", "SAIPA", "SAICA", "professional accountants", "business advisory", "Charles Moagi"],
  authors: [{ name: "Moagi Consulting" }],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://moagiconsulting.co.za/about",
    siteName: "Moagi Consulting",
    title: "About Us | Moagi Consulting",
    description: "Moagi Consulting is a professional accountants and business advisory practice. SAIPA & SAICA registered. Serving SMEs since 2013.",
    images: ["/og-about.jpg"],
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <main className="flex-1">
        <AboutHero />
        <AboutSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}