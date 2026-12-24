import type { Metadata } from "next";
import "./globals.css";
import { AGENCY_CONFIG } from "@/lib/data";
import { getSiteUrl } from "@/lib/blog/categories";
import AnalyticsScripts from "@/components/shared/AnalyticsScripts";
import { LanguageProvider } from "@/context/LanguageContext";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${AGENCY_CONFIG.name} | California Health Insurance Consulting`,
  description:
    "Expert, 100% free consulting for Medicare (Advantage & Supplement), Covered California, and Small Business Group Health Plans across California. Licensed Broker CDI #6020496.",
  keywords: [
    "Ultra Pro One Insurance Solutions",
    "California Medicare Broker",
    "Covered California Certified Agent",
    "Medicare Advantage California",
    "Small Business Health Insurance California",
    "Medigap California",
    "Group health insurance agent",
    "ACA health insurance California",
  ],
  authors: [{ name: AGENCY_CONFIG.name }],
  alternates: {
    types: {
      "application/rss+xml": `${siteUrl}/rss.xml`,
    },
  },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
  openGraph: {
    title: `${AGENCY_CONFIG.name} | California Health Insurance Specialists`,
    description:
      "Get $0 cost guidance for Medicare, Covered California subsidies, and Group Health Insurance plans. Compare top CA carriers today.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    name: AGENCY_CONFIG.name,
    url: siteUrl,
    description:
      "Independent health insurance brokerage in California providing Medicare, Covered California, and Group Health Insurance consulting.",
    telephone: AGENCY_CONFIG.phone,
    email: AGENCY_CONFIG.email,
    areaServed: {
      "@type": "State",
      name: "California",
    },
    priceRange: "$0 (Free Consultation)",
    openingHours: "Mo-Fr 09:00-17:00",
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased text-slate-800 bg-white">
        <AnalyticsScripts />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
