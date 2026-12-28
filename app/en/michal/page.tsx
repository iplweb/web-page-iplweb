import type { Metadata } from "next"
import { AboutPage } from "@/components/about-page"
import { ABOUT, ABOUT_PATH } from "@/lib/about"

export const metadata: Metadata = {
  title: `${ABOUT.en.name}: ${ABOUT.en.role.toLowerCase()}`,
  description: ABOUT.en.description,
  alternates: {
    canonical: ABOUT_PATH.en,
    languages: { pl: ABOUT_PATH.pl, en: ABOUT_PATH.en, "x-default": ABOUT_PATH.pl },
  },
  openGraph: { type: "profile", url: ABOUT_PATH.en, siteName: "iplweb", title: ABOUT.en.name, description: ABOUT.en.description },
}

export default function Page() {
  return <AboutPage language="en" />
}
