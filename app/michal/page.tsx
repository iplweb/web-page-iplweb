import type { Metadata } from "next"
import { AboutPage } from "@/components/about-page"
import { ABOUT, ABOUT_PATH } from "@/lib/about"

export const metadata: Metadata = {
  title: `${ABOUT.pl.name}: ${ABOUT.pl.role.toLowerCase()}`,
  description: ABOUT.pl.description,
  alternates: {
    canonical: ABOUT_PATH.pl,
    languages: { pl: ABOUT_PATH.pl, en: ABOUT_PATH.en, "x-default": ABOUT_PATH.pl },
  },
  openGraph: { type: "profile", url: ABOUT_PATH.pl, siteName: "iplweb", title: ABOUT.pl.name, description: ABOUT.pl.description },
}

export default function Page() {
  return <AboutPage language="pl" />
}
