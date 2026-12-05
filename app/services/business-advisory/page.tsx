import ServiceHero from "@/components/ServiceHero";
import ServiceDetail from "@/components/ServiceDetail";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Business Advisory | Moagi Consulting",
  description: "Tailor-made business advisory services for SMEs. Growth strategy, business planning, performance analysis, and risk assessment. SAIPA & SAICA registered.",
  keywords: ["business advisory", "growth strategy", "business planning", "performance analysis", "risk assessment", "SME advisory"],
  authors: [{ name: "Moagi Consulting" }],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://moagiconsulting.co.za/services/business-advisory",
    siteName: "Moagi Consulting",
    title: "Business Advisory | Moagi Consulting",
    description: "Tailor-made business advisory for SMEs. Growth strategy, planning, performance analysis. SAIPA & SAICA registered.",
    images: ["/og-business-advisory.jpg"],
  },
};

export default function BusinessAdvisoryPage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">

      <main className="flex-1">
        <ServiceDetail
          serviceName="Business Advisory"
          features={[
            { title: "Growth Strategy", description: "Develop comprehensive growth strategies including market expansion, product diversification, and competitive positioning." },
            { title: "Business Planning", description: "Create detailed business plans for startups, expansions, and funding applications with financial projections." },
            { title: "Performance Analysis", description: "KPI development, benchmarking, variance analysis, and performance dashboards for informed decision-making." },
            { title: "Risk Assessment", description: "Identify and mitigate business risks including financial, operational, regulatory, and strategic risks." },
            { title: "Succession Planning", description: "Plan for business continuity and ownership transition with tax-efficient structures." },
            { title: "Mergers & Acquisitions Support", description: "Due diligence, valuation support, and integration planning for M&A transactions." },
          ]}
          benefits={[
            "Deep SME sector expertise",
            "Customized solutions - no templates",
            "Long-term partnership approach",
            "Access to professional networks",
            "Practical, implementable recommendations",
            "Measurable outcome tracking",
          ]}
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}