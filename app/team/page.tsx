import HeroSection from "@/components/HeroSection";
import TeamSection from "@/components/TeamSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Image from "next/image";

export const metadata = {
  title: "Our Team | Moagi Consulting",
  description: "Meet the partners and principals at Moagi Consulting. 50+ expert consultants across Johannesburg, London, New York, and Singapore with deep industry experience.",
  keywords: ["Moagi Consulting team", "consulting partners", "consulting leadership", "expert consultants"],
  authors: [{ name: "Moagi Consulting" }],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://moagiconsulting.co.za/team",
    siteName: "Moagi Consulting",
    title: "Our Team | Moagi Consulting",
    description: "Meet the partners and principals at Moagi Consulting. 50+ expert consultants across four continents.",
    images: ["/og-team.jpg"],
  },
};

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <section className="relative w-full overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="max-w-4xl mx-auto text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Leadership
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
                Our Partners &<br />
                <span className="text-primary">Principals</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto lg:mx-0 leading-relaxed">
                Seasoned experts with deep industry experience and a track record of delivering transformative results
                for clients worldwide.
              </p>
            </div>

            <div className="relative rounded-2xl border border-border overflow-hidden shadow-2xl bg-background/50 backdrop-blur-sm">
              <Image
                src="/images/hero.jpg"
                alt="Moagi Consulting team"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}