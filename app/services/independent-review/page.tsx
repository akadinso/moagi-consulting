import ServiceHero from "@/components/ServiceHero";
import ServiceDetail from "@/components/ServiceDetail";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Independent Review | Moagi Consulting",
  description:
    "Professional independent review services for companies not requiring a full audit. Financial statement reviews, compliance checks, assurance reports. SAIPA & SAICA registered.",
  keywords: [
    "independent review",
    "financial statement review",
    "assurance",
    "companies act",
    "review engagement",
    "SME assurance",
  ],
  authors: [{ name: "Moagi Consulting" }],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://moagiconsulting.co.za/services/independent-review",
    siteName: "Moagi Consulting",
    title: "Independent Review | Moagi Consulting",
    description:
      "Independent review services for SMEs. Not big enough for audit, not small enough for compilation. SAIPA & SAICA registered.",
    images: ["/og-independent-review.jpg"],
  },
};

export default function IndependentReviewPage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <main className="flex-1">
        <ServiceDetail
          serviceName="Independent Review"
          features={[
            {
              title: "Financial Statement Reviews",
              description:
                "Limited assurance engagement in accordance with ISRE 2400, providing negative assurance on financial statements.",
            },
            {
              title: "Companies Act Compliance",
              description:
                "Ensure compliance with Section 30 of the Companies Act for private companies meeting the public interest score threshold.",
            },
            {
              title: "Assurance Reports",
              description:
                "Independent reviewer's report for stakeholders, banks, and regulatory bodies.",
            },
            {
              title: "Compliance Checks",
              description:
                "Review of accounting policies, disclosures, and regulatory compliance specific to your industry.",
            },
            {
              title: "Conversion from Compilation",
              description:
                "Seamless transition from compilation to independent review as your company grows.",
            },
            {
              title: "Stakeholder Reporting",
              description:
                "Enhanced credibility with shareholders, lenders, and investors through independent verification.",
            },
          ]}
          benefits={[
            "Cost-effective alternative to audit",
            "Faster turnaround than full audit",
            "Meets Companies Act requirements",
            "Enhances financial credibility",
            "SAIPA & SAICA registered reviewers",
            "Tailored scope for your needs",
          ]}
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
