import type { Metadata } from "next"
import { SimulatorsPage } from "@/components/simulators-page"
import { SIMULATORS, SIMULATORS_PATH } from "@/lib/simulators"

export const metadata: Metadata = {
  title: SIMULATORS.en.title,
  description: SIMULATORS.en.description,
  alternates: {
    canonical: SIMULATORS_PATH.en,
    languages: { pl: SIMULATORS_PATH.pl, en: SIMULATORS_PATH.en, "x-default": SIMULATORS_PATH.pl },
  },
  // Without these the link preview shows the home page's title and text.
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SIMULATORS_PATH.en,
    siteName: "iplweb",
    title: SIMULATORS.en.title,
    description: SIMULATORS.en.card,
  },
  twitter: { card: "summary_large_image", title: SIMULATORS.en.title, description: SIMULATORS.en.card },
}

export default function Page() {
  return <SimulatorsPage language="en" />
}
