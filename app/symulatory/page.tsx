import type { Metadata } from "next"
import { SimulatorsPage } from "@/components/simulators-page"
import { SIMULATORS, SIMULATORS_PATH } from "@/lib/simulators"

export const metadata: Metadata = {
  title: SIMULATORS.pl.title,
  description: SIMULATORS.pl.description,
  alternates: {
    canonical: SIMULATORS_PATH.pl,
    languages: { pl: SIMULATORS_PATH.pl, en: SIMULATORS_PATH.en, "x-default": SIMULATORS_PATH.pl },
  },
  // Without these the link preview shows the home page's title and text.
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: SIMULATORS_PATH.pl,
    siteName: "iplweb",
    title: SIMULATORS.pl.title,
    description: SIMULATORS.pl.card,
  },
  twitter: { card: "summary_large_image", title: SIMULATORS.pl.title, description: SIMULATORS.pl.card },
}

export default function Page() {
  return <SimulatorsPage language="pl" />
}
