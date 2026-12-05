import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { NavBar } from "@/components/NavBar";
import { Container } from "@/components/Container";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://moagiconsulting.co.za"),
  title: {
    default:
      "Moagi Consulting | Professional Accountants & Tax Practitioners Since 2013",
    template: "%s | Moagi Consulting",
  },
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
  authors: [{ name: "Moagi Consulting", url: "https://moagiconsulting.co.za" }],
  creator: "Moagi Consulting",
  publisher: "Moagi Consulting",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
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
    site: "@moagiconsulting",
  },
  verification: {
    google: "google-site-verification-code",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-ZA"
      className={cn(
        "h-full",
        "antialiased",
        inter.variable,
        plusJakarta.variable,
      )}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <NavBar />
        <Container>{children}</Container>
      </body>
    </html>
  );
}
