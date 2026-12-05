import ServiceHero from "@/components/ServiceHero";
import ServiceDetail from "@/components/ServiceDetail";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Corporate Secretarial | Moagi Consulting",
  description: "Professional corporate secretarial services ensuring Companies Act compliance. CIPC annual returns, board resolutions, share registers, statutory registers. SAIPA & SAICA registered.",
  keywords: ["corporate secretarial", "CIPC compliance", "annual returns", "board resolutions", "share register", "companies act", "statutory registers"],
  authors: [{ name: "Moagi Consulting" }],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://moagiconsulting.co.za/services/corporate-secretarial",
    siteName: "Moagi Consulting",
    title: "Corporate Secretarial | Moagi Consulting",
    description: "Corporate secretarial services for Companies Act compliance. CIPC returns, resolutions, registers. SAIPA & SAICA registered.",
    images: ["/og-corporate-secretarial.jpg"],
  },
};

export default function CorporateSecretarialPage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">

      <main className="flex-1">
        <ServiceDetail
          serviceName="Corporate Secretarial"
          features={[
            { title: "CIPC Annual Returns", description: "Timely preparation and submission of annual returns to maintain active company status and avoid penalties." },
            { title: "Board Resolutions & Minutes", description: "Drafting and maintenance of board resolutions, meeting minutes, and decision records for governance compliance." },
            { title: "Share Register Maintenance", description: "Maintain accurate share registers, share certificates, and transfer registers per Companies Act requirements." },
            { title: "Statutory Registers", description: "Maintain registers of directors, secretaries, auditors, and beneficial owners as legally required." },
            { title: "Company Changes & Amendments", description: "Handle director changes, address updates, name changes, MOI amendments, and share capital alterations." },
            { title: "Governance Advisory", description: "Advice on King IV principles, board composition, committee structures, and corporate governance best practices." },
          ]}
          benefits={[
            "Avoid CIPC penalties and deregistration",
            "Professional governance framework",
            "Reduced administrative burden",
            "Expert Companies Act knowledge",
            "Confidentiality and data security",
            "Annual compliance calendar management",
          ]}
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}