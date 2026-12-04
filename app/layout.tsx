import type React from "react"
import type { Metadata } from "next"
import Script from "next/script"
import { Analytics } from "@vercel/analytics/react"
import "./globals.css"
import ClientLayout from "./client-layout"
import { Suspense } from "react"
import { COMPANY, SITE_URL } from "@/lib/company"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "iplweb – oprogramowanie dla uczelni, bibliotek i szpitali | BPP, DSpace, Python",
    template: "%s | iplweb",
  },
  description:
    "Michał Pasternak, IPL: systemy dla instytucji naukowych i bibliotek. Bibliografia Publikacji Pracowników (BPP), wdrożenia i opieka nad repozytoriami DSpace, oprogramowanie na zamówienie w Pythonie i Django, AI w medycynie.",
  authors: [{ name: "Michał Pasternak" }],
  creator: "Michał Pasternak",
  publisher: COMPANY.name,
  alternates: { canonical: "/", languages: { pl: "/", en: "/en", "x-default": "/" } },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    alternateLocale: ["en_GB"],
    url: "/",
    siteName: "iplweb",
    title: "iplweb – oprogramowanie dla uczelni, bibliotek i szpitali | BPP, DSpace, Python",
    description:
      "Michał Pasternak, IPL: systemy dla instytucji naukowych i bibliotek. Bibliografia Publikacji Pracowników (BPP), wdrożenia i opieka nad repozytoriami DSpace, oprogramowanie na zamówienie w Pythonie i Django, AI w medycynie.",
  },
  twitter: {
    card: "summary_large_image",
    title: "iplweb – oprogramowanie dla uczelni, bibliotek i szpitali | BPP, DSpace, Python",
    description:
      "Michał Pasternak, IPL: systemy dla instytucji naukowych i bibliotek. Bibliografia Publikacji Pracowników (BPP), wdrożenia i opieka nad repozytoriami DSpace, oprogramowanie na zamówienie w Pythonie i Django, AI w medycynie.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
}

// What search engines read about the company. Only facts shown on the site.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: COMPANY.name,
  alternateName: "iplweb",
  description:
    "Michał Pasternak, IPL: systemy dla instytucji naukowych i bibliotek. Bibliografia Publikacji Pracowników (BPP), wdrożenia i opieka nad repozytoriami DSpace, oprogramowanie na zamówienie w Pythonie i Django, AI w medycynie.",
  url: SITE_URL,
  logo: `${SITE_URL}/images/ipl-logo-large.png`,
  image: `${SITE_URL}/opengraph-image`,
  telephone: COMPANY.phone,
  email: COMPANY.email,
  vatID: `PL${COMPANY.nip}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.street,
    postalCode: COMPANY.postalCode,
    addressCountry: "PL",
  },
  founder: { "@type": "Person", name: "Michał Pasternak" },
  areaServed: { "@type": "Country", name: "Poland" },
  sameAs: ["https://github.com/iplweb", "https://bpp.iplweb.pl", "https://dspace.iplweb.pl"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl">
      <head>
        <Script
          defer
          data-domain="iplweb.pl"
          src="https://plausible.io/js/script.hash.outbound-links.js"
          strategy="afterInteractive"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }} />
      </head>
      <Suspense fallback={null}>
        <ClientLayout>
          {children}
          <Analytics />
        </ClientLayout>
      </Suspense>
    </html>
  )
}
