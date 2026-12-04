import type { Metadata } from "next"
import { Home } from "@/components/home"
import { I18nProvider } from "@/lib/i18n"

export const metadata: Metadata = {
  title: { absolute: "iplweb – software for universities, libraries and hospitals | BPP, DSpace, Python" },
  description: "Michał Pasternak, IPL (Poland): systems for research institutions and libraries. DSpace repository implementation and maintenance, the Employee Publications Bibliography (BPP), custom software in Python and Django, AI in medicine.",
  alternates: { canonical: "/en", languages: { pl: "/", en: "/en", "x-default": "/" } },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/en",
    siteName: "iplweb",
    title: "iplweb – software for universities, libraries and hospitals | BPP, DSpace, Python",
    description: "Michał Pasternak, IPL (Poland): systems for research institutions and libraries. DSpace repository implementation and maintenance, the Employee Publications Bibliography (BPP), custom software in Python and Django, AI in medicine.",
  },
  twitter: { card: "summary_large_image", title: "iplweb – software for universities, libraries and hospitals | BPP, DSpace, Python", description: "Michał Pasternak, IPL (Poland): systems for research institutions and libraries. DSpace repository implementation and maintenance, the Employee Publications Bibliography (BPP), custom software in Python and Django, AI in medicine." },
}

export default function Page() {
  return (
    <I18nProvider language="en">
      <Home />
    </I18nProvider>
  )
}
