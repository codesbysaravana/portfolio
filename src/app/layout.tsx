import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader, Inter, Playfair_Display } from "next/font/google";
import { SmoothScrollProvider } from "@/lib/scroll/smooth-scroll-provider";
import { GSAPProvider } from "@/lib/motion/gsap-provider";
import { ProgressBar } from "@/components/layout/progress-bar";
import { NavFloat } from "@/components/layout/nav-float";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, SAME_AS } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["900"],
});

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      alternateName: "Saravana Priyan",
      url: SITE_URL,
      jobTitle: "Backend & Automation Developer",
      address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
      sameAs: SAME_AS,
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: `${SITE_NAME} — backend and automation services`,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: [{ "@type": "City", name: "Chennai" }, { "@type": "Country", name: "India" }],
      serviceType: ["WhatsApp automation", "Billing dashboards", "Backend development"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} ${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="grain">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Skip link for accessibility */}
        <a href="#identity" className="skip-link">
          Skip to content
        </a>

        <GSAPProvider>
          <SmoothScrollProvider>
            <ProgressBar />
            <NavFloat />
            {children}
          </SmoothScrollProvider>
        </GSAPProvider>
      </body>
    </html>
  );
}
