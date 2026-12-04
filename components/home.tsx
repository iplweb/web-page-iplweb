"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Mail, Phone } from "lucide-react"
import { BookingLink } from "@/components/booking-link"
import { COMPANY, COMPANY_LINE } from "@/lib/company"
import { languagePath, useI18n, type Language } from "@/lib/i18n"

// A business card that points to the working sites. Only facts that the sites
// themselves show; screenshots in public/images/sites (refresh them when a site
// changes noticeably).

type Site = { host: string; image: string; title: string; text: string }

type Copy = {
  title: string
  lead: string
  sitesTitle: string
  sites: Site[]
  visit: string
  alsoTitle: string
  custom: { title: string; text: string }
  code: { title: string; text: string }
  talks: { title: string; items: { title: string; url: string }[] }
  aboutTitle: string
  about: string
  contactTitle: string
  contactText: string
  book: string
  close: string
  privacy: string
  status: string
  switchTo: string
}

const TALKS_URLS = {
  django: "https://www.youtube.com/watch?v=qh13aUh-EEs",
  llm: "https://www.youtube.com/watch?v=8o6_JiRYMw0",
}

const COPY: Record<Language, Copy> = {
  pl: {
    title: "Oprogramowanie dla uczelni, bibliotek i medycyny",
    lead: "Michał Pasternak, IPL. Projektuję, wdrażam i utrzymuję systemy, na których pracują instytucje naukowe. Najprościej pokazać je na działających stronach:",
    sitesTitle: "Serwisy",
    sites: [
      {
        host: "bpp.iplweb.pl",
        image: "/images/sites/bpp.webp",
        title: "Bibliografia Publikacji Pracowników",
        text: "System do ewidencji dorobku naukowego uczelni i instytutów: wymiana danych z PBN, punkty, sloty i ewaluacja, raporty. Otwarty kod na licencji MIT, rozwijany od 2004 roku.",
      },
      {
        host: "dspace.iplweb.pl",
        image: "/images/sites/dspace.webp",
        title: "Repozytoria DSpace",
        text: "Instalacja DSpace 10, migracja ze starszych wersji i innych systemów, wygląd w barwach uczelni, dostępność WCAG i stała opieka nad repozytorium.",
      },
      {
        host: "ai.iplweb.pl",
        image: "/images/sites/ai.webp",
        title: "Sztuczna inteligencja w medycynie",
        text: "Przetwarzanie tekstów medycznych i wsparcie decyzji w anestezjologii i intensywnej terapii.",
      },
    ],
    visit: "Otwórz",
    alsoTitle: "Poza tym",
    custom: {
      title: "Oprogramowanie na zamówienie",
      text: "Aplikacje internetowe i integracje w Pythonie i Django, dla instytucji i firm.",
    },
    code: { title: "Otwarty kod", text: "Projekty i biblioteki na GitHubie:" },
    talks: {
      title: "Wystąpienia",
      items: [
        { title: "10 lat z Pythonem i Django", url: TALKS_URLS.django },
        { title: "Duże modele językowe w medycynie i anestezjologii", url: TALKS_URLS.llm },
      ],
    },
    aboutTitle: "Kto to robi",
    about:
      "Nazywam się Michał Pasternak. Pod marką iplweb prowadzę działalność informatyczną: systemy dla instytucji naukowych i bibliotek oraz rozwiązania IT dla medycyny, zwłaszcza anestezjologii.",
    contactTitle: "Kontakt",
    contactText: "Najszybciej przez krótką rozmowę online. Można też napisać albo zadzwonić.",
    book: "Umów spotkanie",
    close: "Zamknij",
    privacy: "Polityka prywatności",
    status: "Status usług",
    switchTo: "English",
  },
  en: {
    title: "Software for universities, libraries and medicine",
    lead: "Michał Pasternak, IPL (Poland). I design, implement and maintain systems that research institutions work with. The working sites show them best:",
    sitesTitle: "Sites",
    sites: [
      {
        host: "dspace.iplweb.pl",
        image: "/images/sites/dspace-en.webp",
        title: "DSpace repositories",
        text: "DSpace 10 installation, migration from older versions and other systems, your institution's look, WCAG accessibility and ongoing repository support. In ten languages.",
      },
      {
        host: "bpp.iplweb.pl",
        image: "/images/sites/bpp.webp",
        title: "Employee Publications Bibliography (BPP)",
        text: "A research output system for Polish universities and institutes: data exchange with the Polish Scholarly Bibliography (PBN), evaluation points and slots, reports. Open source (MIT), developed since 2004. The site is in Polish.",
      },
      {
        host: "ai.iplweb.pl",
        image: "/images/sites/ai.webp",
        title: "Artificial intelligence in medicine",
        text: "Medical text processing and decision support in anaesthesiology and intensive care.",
      },
    ],
    visit: "Open",
    alsoTitle: "Also",
    custom: {
      title: "Custom software",
      text: "Web applications and integrations in Python and Django, for institutions and companies.",
    },
    code: { title: "Open source", text: "Projects and libraries on GitHub:" },
    talks: {
      title: "Talks (in Polish)",
      items: [
        { title: "10 years with Python and Django", url: TALKS_URLS.django },
        { title: "Large language models in medicine and anaesthesiology", url: TALKS_URLS.llm },
      ],
    },
    aboutTitle: "Who does it",
    about:
      "I am Michał Pasternak. Under the iplweb name I run a software business: systems for research institutions and libraries, and IT for medicine, especially anaesthesiology.",
    contactTitle: "Contact",
    contactText: "The quickest way is a short online call. You can also write or phone.",
    book: "Book a call",
    close: "Close",
    privacy: "Privacy policy (in Polish)",
    status: "Service status",
    switchTo: "Polski",
  },
}

const GITHUB = [
  { name: "github.com/iplweb", url: "https://github.com/iplweb" },
  { name: "github.com/mpasternak", url: "https://github.com/mpasternak" },
]

const external = { target: "_blank", rel: "noopener noreferrer" } as const
const eyebrow = "text-sm font-medium uppercase tracking-wider text-neutral-500"
const link = "text-primary hover:underline underline-offset-4"

function SiteRow({ site, visit, reverse }: { site: Site; visit: string; reverse: boolean }) {
  const url = `https://${site.host}`
  return (
    <article className="grid items-center gap-8 md:grid-cols-5 md:gap-12">
      <a href={url} {...external} tabIndex={-1} aria-hidden className={`group block md:col-span-3 ${reverse ? "md:order-2" : ""}`}>
        <div className="overflow-hidden rounded-xl border bg-white shadow-sm transition-shadow group-hover:shadow-md">
          <div className="flex items-center gap-2 border-b bg-neutral-50 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            <span className="ml-3 truncate text-xs text-neutral-500">{site.host}</span>
          </div>
          <Image src={site.image} alt="" width={1200} height={750} className="block h-auto w-full" />
        </div>
      </a>
      <div className="md:col-span-2">
        <h3 className="text-2xl font-semibold text-neutral-900 text-balance">{site.title}</h3>
        <p className="mt-3 leading-relaxed text-neutral-600 text-pretty">{site.text}</p>
        <a href={url} {...external} className={`mt-5 inline-flex items-center gap-1 font-medium ${link}`}>
          {visit} {site.host}
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </article>
  )
}

export function Home() {
  const { language, setLanguage } = useI18n()
  const c = COPY[language]
  const other: Language = language === "pl" ? "en" : "pl"
  const labels = { title: c.book, close: c.close, language }
  const button = "rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700"

  return (
    <div className="min-h-screen bg-white text-neutral-800">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href={languagePath(language)} aria-label="iplweb">
          <Image src="/images/ipl-logo-poziome-small.png" alt="iplweb" width={160} height={50} className="h-8 w-auto" priority />
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          <a
            href={languagePath(other)}
            hrefLang={other}
            lang={other}
            onClick={(event) => {
              event.preventDefault()
              setLanguage(other)
            }}
            className="text-neutral-600 hover:text-neutral-900"
          >
            {c.switchTo}
          </a>
          <BookingLink labels={labels} className={button}>
            {c.book}
          </BookingLink>
        </nav>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-6 pb-16 pt-16 md:pt-24">
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-neutral-900 text-balance md:text-6xl">
            {c.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600 text-pretty">{c.lead}</p>
        </section>

        <section aria-labelledby="serwisy" className="mx-auto max-w-6xl px-6 pb-24">
          <h2 id="serwisy" className="sr-only">
            {c.sitesTitle}
          </h2>
          <div className="space-y-20 md:space-y-28">
            {c.sites.map((site, index) => (
              <SiteRow key={site.host} site={site} visit={c.visit} reverse={index % 2 === 1} />
            ))}
          </div>
        </section>

        <section aria-labelledby="poza-tym" className="border-t bg-neutral-50">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 id="poza-tym" className={eyebrow}>
              {c.alsoTitle}
            </h2>
            <div className="mt-8 grid gap-10 md:grid-cols-3">
              <div>
                <h3 className="font-semibold text-neutral-900">{c.custom.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{c.custom.text}</p>
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900">{c.code.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{c.code.text}</p>
                <ul className="mt-2 space-y-1 text-sm">
                  {GITHUB.map(({ name, url }) => (
                    <li key={url}>
                      <a href={url} {...external} className={link}>
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900">{c.talks.title}</h3>
                <ul className="mt-2 space-y-2 text-sm">
                  {c.talks.items.map(({ title, url }) => (
                    <li key={url}>
                      <a href={url} {...external} className={link}>
                        {title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-12 md:grid-cols-2">
            <div className="flex items-start gap-5">
              <Image
                src="/images/michal-pasternak-photo.jpg"
                alt="Michał Pasternak"
                width={96}
                height={114}
                className="h-24 w-20 shrink-0 rounded-lg object-cover"
              />
              <div>
                <h2 className={eyebrow}>{c.aboutTitle}</h2>
                <p className="mt-3 leading-relaxed text-neutral-600 text-pretty">{c.about}</p>
              </div>
            </div>
            <div id="kontakt">
              <h2 className={eyebrow}>{c.contactTitle}</h2>
              <p className="mt-3 leading-relaxed text-neutral-600">{c.contactText}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <BookingLink labels={labels} className={button}>
                  {c.book}
                </BookingLink>
                <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-2 text-sm hover:text-primary">
                  <Mail className="h-4 w-4" aria-hidden />
                  {COMPANY.email}
                </a>
                <a
                  href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 text-sm hover:text-primary"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {COMPANY.phone}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-neutral-500 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY_LINE}
          </p>
          <p className="flex gap-5">
            <Link href="/prywatnosc" className="hover:text-neutral-900">
              {c.privacy}
            </Link>
            <a href="https://status.iplweb.pl" {...external} className="hover:text-neutral-900">
              {c.status}
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
