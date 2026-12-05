import type { Metadata } from "next"
import { PrivacyPage } from "@/components/privacy-page"
import { PRIVACY, PRIVACY_PATH } from "@/lib/privacy"

export const metadata: Metadata = {
  title: PRIVACY.en.title,
  description: PRIVACY.en.description,
  alternates: {
    canonical: PRIVACY_PATH.en,
    languages: { pl: PRIVACY_PATH.pl, en: PRIVACY_PATH.en, "x-default": PRIVACY_PATH.pl },
  },
}

export default function Page() {
  return <PrivacyPage language="en" />
}
