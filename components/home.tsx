"use client"

import Image from "next/image"
import Link from "next/link"
import { BookingLink } from "@/components/booking-link"
import { COMPANY, COMPANY_LINE } from "@/lib/company"
import { languagePath, useI18n, type Language } from "@/lib/i18n"

// A poster, not a portfolio: four colour fields in a grid, each in the colour of
// its site, with the name set huge and cropped by the edge. The site's screenshot
// sits under the colour as texture (public/images/sites), never in a frame.
// Bottom right: who and how to reach. Only facts the sites themselves show.

type SiteId = "bpp" | "dspace" | "ai"
type SiteCopy = { title: string; text: string; image: string }

type Copy = {
  title: string
  lead: string
  sites: Record<SiteId, SiteCopy>
  order: SiteId[]
  aboutName: string
  about: string
  book: string
  close: string
  also: { before: string; custom: string; github: string; talks: string; after: string }
  privacy: string
  status: string
  switchTo: string
}

const COPY: Record<Language, Copy> = {
  pl: {
    title: "Systemy dla nauki i medycyny",
    lead: "Uczelnie, biblioteki i szpitale. Od pomysłu, przez wdrożenie, po lata utrzymania.",
    sites: {
      bpp: {
        title: "Bibliografia Publikacji Pracowników",
        text: "Dorobek naukowy uczelni: PBN, punkty, sloty, ewaluacja. Otwarty kod, rozwijany od 2004 roku.",
        image: "/images/sites/bpp.webp",
      },
      dspace: {
        title: "Repozytoria DSpace",
        text: "Instalacja DSpace 10, migracja, wygląd uczelni, WCAG i stała opieka.",
        image: "/images/sites/dspace.webp",
      },
      ai: {
        title: "AI w medycynie",
        text: "Teksty medyczne i wsparcie decyzji w anestezjologii i intensywnej terapii.",
        image: "/images/sites/ai.webp",
      },
    },
    order: ["bpp", "dspace", "ai"],
    aboutName: "Michał Pasternak",
    about:
      "Pod marką iplweb prowadzę działalność informatyczną: systemy dla instytucji naukowych i bibliotek oraz rozwiązania IT dla medycyny, zwłaszcza anestezjologii.",
    book: "Umów spotkanie",
    close: "Zamknij",
    also: {
      before: "Robię też ",
      custom: "oprogramowanie na zamówienie w Pythonie i Django",
      github: "otwarty kod na GitHubie",
      talks: "wystąpienia",
      after: ".",
    },
    privacy: "Polityka prywatności",
    status: "Status usług",
    switchTo: "English",
  },
  en: {
    title: "Systems for science and medicine",
    lead: "Universities, libraries and hospitals. From the idea, through implementation, to years of maintenance.",
    sites: {
      bpp: {
        title: "Employee Publications Bibliography",
        text: "Research output for Polish universities: PBN, evaluation points and slots. Open source, developed since 2004. Site in Polish.",
        image: "/images/sites/bpp.webp",
      },
      dspace: {
        title: "DSpace repositories",
        text: "DSpace 10 installation, migration, your institution's look, WCAG and ongoing support. In ten languages.",
        image: "/images/sites/dspace-en.webp",
      },
      ai: {
        title: "AI in medicine",
        text: "Medical text processing and decision support in anaesthesiology and intensive care.",
        image: "/images/sites/ai.webp",
      },
    },
    order: ["dspace", "bpp", "ai"],
    aboutName: "Michał Pasternak",
    about:
      "Under the iplweb name I run a software business in Poland: systems for research institutions and libraries, and IT for medicine, especially anaesthesiology.",
    book: "Book a call",
    close: "Close",
    also: {
      before: "I also write ",
      custom: "custom software in Python and Django",
      github: "open source on GitHub",
      talks: "give talks (in Polish)",
      after: ".",
    },
    privacy: "Privacy policy (in Polish)",
    status: "Service status",
    switchTo: "Polski",
  },
}

// Each tile in its site's own colour. `blend` puts the screenshot into the colour:
// multiply on light fields, an inverted screen on black.
const LOOK: Record<SiteId, { host: string; word: string; field: string; ink: string; blend: string }> = {
  bpp: {
    host: "bpp.iplweb.pl",
    word: "BPP",
    field: "bg-[#F9992A]",
    ink: "text-black",
    blend: "mix-blend-multiply grayscale opacity-35",
  },
  dspace: {
    host: "dspace.iplweb.pl",
    word: "DSpace",
    field: "bg-[#1F4FD1]",
    ink: "text-white",
    blend: "mix-blend-multiply grayscale opacity-50",
  },
  ai: {
    host: "ai.iplweb.pl",
    word: "AI",
    field: "bg-black",
    ink: "text-white",
    blend: "mix-blend-screen invert grayscale opacity-35",
  },
}

// Grid placement on wide screens: big tile top left, the rest around it,
// contact bottom right.
const PLACE = [
  "lg:col-span-7 lg:row-span-1",
  "lg:col-span-5 lg:row-span-1",
  "lg:col-span-5 lg:row-span-1",
]

const external = { target: "_blank", rel: "noopener noreferrer" } as const
const wide = { fontStretch: "125%" } as const
const focus = "focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-8px]"

function SiteTile({ id, copy, index }: { id: SiteId; copy: SiteCopy; index: number }) {
  const look = LOOK[id]
  return (
    <a
      href={`https://${look.host}`}
      {...external}
      style={{ animationDelay: `${index * 140}ms` }}
      className={`tile-in group relative isolate flex min-h-[62vh] flex-col overflow-hidden p-7 sm:p-10 lg:min-h-0 ${look.field} ${look.ink} ${focus} focus-visible:outline-current ${PLACE[index]}`}
    >
      <Image
        src={copy.image}
        alt=""
        width={1200}
        height={750}
        sizes="(min-width: 1024px) 60vw, 100vw"
        className={`pointer-events-none absolute -right-[38%] top-[9%] -z-10 w-[100%] max-w-none origin-top-left -rotate-[7deg] transition-transform duration-700 ease-out group-hover:-rotate-[4deg] group-hover:scale-[1.03] motion-reduce:transition-none ${look.blend}`}
      />
      <div className="flex items-start justify-between gap-6 text-sm font-medium">
        <span>{look.host}</span>
        <span aria-hidden className="text-2xl leading-none transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
          ↗
        </span>
      </div>
      <div className="mt-auto max-w-md pt-24">
        <h2 className="text-2xl font-bold leading-tight sm:text-3xl" style={wide}>
          {copy.title}
        </h2>
        <p className="mt-3 text-base leading-relaxed opacity-90">{copy.text}</p>
      </div>
      <span
        aria-hidden
        style={wide}
        className="pointer-events-none mt-6 -mb-[0.2em] -ml-[0.06em] block select-none whitespace-nowrap font-black leading-[0.78] tracking-[-0.05em] text-[clamp(5.5rem,17vw,15rem)]"
      >
        {look.word}
      </span>
    </a>
  )
}

export function Home() {
  const { language, setLanguage } = useI18n()
  const c = COPY[language]
  const other: Language = language === "pl" ? "en" : "pl"
  const labels = { title: c.book, close: c.close, language }

  return (
    <div className="min-h-screen bg-white font-[family-name:var(--font-archivo)] text-black">
      <header className="flex items-center justify-between px-3 py-4 sm:px-5">
        <Link href={languagePath(language)} aria-label="iplweb" className="rounded-sm focus-visible:outline focus-visible:outline-2">
          <Image src="/images/ipl-logo-poziome-small.png" alt="iplweb" width={160} height={50} className="h-8 w-auto" priority />
        </Link>
        <a
          href={languagePath(other)}
          hrefLang={other}
          lang={other}
          onClick={(event) => {
            event.preventDefault()
            setLanguage(other)
          }}
          className="rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2"
        >
          {c.switchTo}
        </a>
      </header>

      <main className="px-3 sm:px-5">
        <div className="pb-8 pt-6 sm:pb-12 sm:pt-10">
          <h1
            style={wide}
            className="max-w-[14ch] text-[clamp(2.75rem,7.5vw,7.5rem)] font-black leading-[0.9] tracking-[-0.035em]"
          >
            {c.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-700 sm:text-xl">{c.lead}</p>
        </div>

        <div className="grid gap-3 lg:h-[150vh] lg:max-h-[1400px] lg:min-h-[1000px] lg:grid-cols-12 lg:grid-rows-2">
          {c.order.map((id, index) => (
            <SiteTile key={id} id={id} copy={c.sites[id]} index={index} />
          ))}

          <section
            aria-label={c.aboutName}
            style={{ animationDelay: "420ms" }}
            className="tile-in flex min-h-[62vh] flex-col bg-[#FFC52E] p-7 sm:p-10 lg:col-span-7 lg:min-h-0"
          >
            <div className="flex items-start gap-5">
              <Image
                src="/images/michal-pasternak-photo.jpg"
                alt=""
                width={96}
                height={114}
                className="h-24 w-20 shrink-0 object-cover grayscale"
              />
              <p className="max-w-md text-base leading-relaxed">{c.about}</p>
            </div>
            <div className="mt-auto pt-16">
              <p style={wide} className="text-[clamp(2.5rem,5.5vw,5.5rem)] font-black leading-[0.9] tracking-[-0.035em]">
                {c.aboutName}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-lg font-medium">
                <BookingLink
                  labels={labels}
                  className="bg-black px-5 py-3 text-base text-[#FFC52E] transition-colors hover:bg-neutral-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  {c.book}
                </BookingLink>
                <a href={`mailto:${COMPANY.email}`} className="underline decoration-2 underline-offset-4 hover:no-underline">
                  {COMPANY.email}
                </a>
                <a
                  href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                  className="underline decoration-2 underline-offset-4 hover:no-underline"
                >
                  {COMPANY.phone}
                </a>
              </div>
            </div>
          </section>
        </div>

        <p className="max-w-3xl py-12 text-lg leading-relaxed text-neutral-700">
          {c.also.before}
          <span className="text-black">{c.also.custom}</span>,{" "}
          <a href="https://github.com/iplweb" {...external} className="text-black underline decoration-2 underline-offset-4 hover:no-underline">
            {c.also.github}
          </a>{" "}
          {language === "pl" ? "i " : "and "}
          <a
            href="https://www.youtube.com/watch?v=8o6_JiRYMw0"
            {...external}
            className="text-black underline decoration-2 underline-offset-4 hover:no-underline"
          >
            {c.also.talks}
          </a>
          {c.also.after}
        </p>
      </main>

      <footer className="flex flex-col gap-2 border-t border-neutral-200 px-3 py-6 text-sm text-neutral-600 sm:px-5 md:flex-row md:justify-between">
        <p>
          © {new Date().getFullYear()} {COMPANY_LINE}
        </p>
        <p className="flex gap-5">
          <Link href="/prywatnosc" className="hover:text-black">
            {c.privacy}
          </Link>
          <a href="https://status.iplweb.pl" {...external} className="hover:text-black">
            {c.status}
          </a>
        </p>
      </footer>
    </div>
  )
}
