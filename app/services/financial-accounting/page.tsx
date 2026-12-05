import ServiceHero from "@/components/ServiceHero";
import ServiceDetail from "@/components/ServiceDetail";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Financial Accounting | Moagi Consulting",
  description: "Professional financial accounting services for SMEs. Monthly bookkeeping, annual financial statements, management accounts, and cash flow management. SAIPA & SAICA registered.",
  keywords: ["financial accounting", "bookkeeping", "financial statements", "management accounts", "cash flow", "SME accounting"],
  authors: [{ name: "Moagi Consulting" }],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://moagiconsulting.co.za/services/financial-accounting",
    siteName: "Moagi Consulting",
    title: "Financial Accounting | Moagi Consulting",
    description: "Professional financial accounting services for SMEs. Monthly bookkeeping, annual financial statements, management accounts.",
    images: ["/og-financial-accounting.jpg"],
  },
};

export default function FinancialAccountingPage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">

      <main className="flex-1">
        <ServiceDetail
          serviceName="Financial Accounting"
          features={[
            { title: "Monthly Bookkeeping", description: "Accurate daily transaction recording, bank reconciliations, and ledger maintenance to keep your books current and compliant." },
            { title: "Annual Financial Statements", description: "Preparation of statutory financial statements in accordance with IFRS for SMEs and Companies Act requirements." },
            { title: "Management Accounts", description: "Monthly or quarterly management reporting with KPIs, variance analysis, and actionable insights for decision-making." },
            { title: "Cash Flow Management", description: "Cash flow forecasting, monitoring, and optimization to ensure your business maintains healthy liquidity." },
            { title: "VAT Returns", description: "Monthly or bi-monthly VAT return preparation and submission, ensuring SARS compliance and optimal VAT recovery." },
            { title: "Payroll Processing", description: "Complete payroll management including PAYE, UIF, SDL calculations, and statutory submissions." },
          ]}
          benefits={[
            "SAIPA & SAICA registered professionals",
            "Cloud-based accounting (Xero, QuickBooks, Sage)",
            "Real-time financial visibility",
            "Fixed monthly pricing - no surprises",
            "Dedicated account manager",
            "SARS compliant processes",
          ]}
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}