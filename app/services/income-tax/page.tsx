import ServiceHero from "@/components/ServiceHero";
import ServiceDetail from "@/components/ServiceDetail";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Income Tax | Moagi Consulting",
  description: "Professional income tax services for individuals and businesses. Tax returns, tax planning, SARS disputes, VAT returns. SAIPA & SAICA registered. Keeping your tax affairs in order.",
  keywords: ["income tax", "tax returns", "tax planning", "SARS disputes", "VAT returns", "tax compliance", "PAYE"],
  authors: [{ name: "Moagi Consulting" }],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://moagiconsulting.co.za/services/income-tax",
    siteName: "Moagi Consulting",
    title: "Income Tax | Moagi Consulting",
    description: "Professional income tax services. Tax returns, planning, SARS disputes, VAT. SAIPA & SAICA registered.",
    images: ["/og-income-tax.jpg"],
  },
};

export default function IncomeTaxPage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <main className="flex-1">
        <ServiceDetail
          serviceName="Income Tax"
          features={[
            { title: "Tax Returns (ITR12/ITR14)", description: "Preparation and submission of individual and corporate tax returns with full supporting schedules." },
            { title: "Tax Planning & Optimization", description: "Proactive tax planning to minimize liabilities through legal deductions, credits, and structuring." },
            { title: "SARS Disputes & Objections", description: "Representation in SARS audits, verifications, objections, and appeals with proven track record." },
            { title: "VAT Returns & Compliance", description: "Monthly/bi-monthly VAT201 returns, VAT vendor registration, and vendor reconciliations." },
            { title: "PAYE & UIF Returns", description: "Monthly EMP201 returns, annual IRP5/IT3(a) certificates, and UIF declarations." },
            { title: "Provisional Tax", description: "First and second provisional tax calculations and submissions (IRP6) to avoid penalties." },
          ]}
          benefits={[
            "Up-to-date with latest tax legislation",
            "SARS eFiling registered practitioners",
            "Penalty prevention and mitigation",
            "Tax-efficient business structures",
            "Year-round tax support",
            "Transparent fixed fees",
          ]}
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}