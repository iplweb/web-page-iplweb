"use client"

import Image from "next/image"
import Link from "next/link"
import { BookingLink } from "@/components/booking-link"
import { COMPANY, COMPANY_LINE } from "@/lib/company"
import { languagePath, useI18n, type Language } from "@/lib/i18n"
import { PRIVACY_PATH } from "@/lib/privacy"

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
  also: {
    custom: string
    code: { title: string; links: { label: string; url: string }[] }
    talks: { title: string; links: { label: string; url: string }[] }
  }
  privacy: string
  status: string
  switchTo: string
}

const GITHUB = [
  { label: "github.com/iplweb", url: "https://github.com/iplweb" },
  { label: "github.com/mpasternak", url: "https://github.com/mpasternak" },
]

const TALKS = {
  django: "https://www.youtube.com/watch?v=qh13aUh-EEs",
  llm: "https://www.youtube.com/watch?v=8o6_JiRYMw0",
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
      custom: "Piszę też oprogramowanie na zamówienie: od pomysłu po lata utrzymania.",
      code: { title: "Otwarty kod", links: GITHUB },
      talks: {
        title: "Wystąpienia (przed erą AI)",
        links: [
          { label: "10 lat z Pythonem i Django", url: TALKS.django },
          { label: "Modele językowe w medycynie", url: TALKS.llm },
        ],
      },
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
    order: ["bpp", "dspace", "ai"],
    aboutName: "Michał Pasternak",
    about:
      "Under the iplweb name I run a software business in Poland: systems for research institutions and libraries, and IT for medicine, especially anaesthesiology.",
    book: "Book a call",
    close: "Close",
    also: {
      custom: "I also write custom software, from the first idea to years of maintenance.",
      code: { title: "Open source", links: GITHUB },
      talks: {
        title: "Talks (before the AI era)",
        links: [
          { label: "10 years with Python and Django", url: TALKS.django },
          { label: "Language models in medicine", url: TALKS.llm },
        ],
      },
    },
    privacy: "Privacy policy",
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
  "lg:col-span-8 lg:row-span-1",
  "lg:col-span-4 lg:row-span-1",
  "lg:col-span-5 lg:row-span-1",
]

const external = { target: "_blank", rel: "noopener noreferrer" } as const
const wide = { fontStretch: "125%" } as const
const inline = "underline decoration-2 underline-offset-4 hover:no-underline"
const focus = "focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-8px]"

function SiteTile({ id, copy, index }: { id: SiteId; copy: SiteCopy; index: number }) {
  const look = LOOK[id]
  return (
    <a
      href={`https://${look.host}`}
      {...external}
      style={{ animationDelay: `${index * 140}ms` }}
      className={`tile-in group relative isolate flex min-h-[62vh] flex-col overflow-hidden p-7 sm:p-10 lg:min-h-0 lg:p-[clamp(1.25rem,3vh,2.5rem)] ${look.field} ${look.ink} ${focus} focus-visible:outline-current ${PLACE[index]}`}
    >
      <Image
        src={copy.image}
        alt=""
        width={1200}
        height={750}
        sizes="(min-width: 1024px) 60vw, 100vw"
        className={`pointer-events-none absolute -right-[42%] top-[5%] -z-10 w-[130%] max-w-none origin-top-left -rotate-[7deg] ${look.blend}`}
      />
      <div className="flex items-start justify-between gap-6 text-sm font-medium">
        <span>{look.host}</span>
        <span aria-hidden className="text-2xl leading-none transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
          ↗
        </span>
      </div>
      <div className="mt-auto max-w-md pt-24 lg:pt-6">
        <h2 className="text-2xl font-bold leading-tight sm:text-3xl lg:text-[clamp(1.25rem,min(2.2vw,3.4vh),3rem)]" style={wide}>
          {copy.title}
        </h2>
        <p className="mt-3 text-base leading-relaxed opacity-90 lg:mt-2 lg:text-[clamp(0.8rem,1.8vh,1.35rem)]">{copy.text}</p>
      </div>
      <span
        aria-hidden
        style={wide}
        className="pointer-events-none mt-6 -mb-[0.2em] -ml-[0.06em] block select-none whitespace-nowrap font-black leading-[0.78] tracking-[-0.05em] text-[clamp(5.5rem,17vw,15rem)] lg:mt-3 lg:text-[clamp(4rem,min(15vw,22vh),20rem)]"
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
    <div className="flex min-h-screen flex-col bg-white font-[family-name:var(--font-archivo)] text-black lg:h-dvh lg:min-h-[640px] lg:overflow-hidden">
      <header className="flex shrink-0 items-center justify-between px-3 py-3 sm:px-5">
        <Link href={languagePath(language)} aria-label="iplweb" className="rounded-sm focus-visible:outline focus-visible:outline-2">
          <Image src="/images/ipl-logo-poziome-small.png" alt="iplweb" width={160} height={50} className="h-8 w-auto" priority />
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium sm:gap-6">
          <a href={`mailto:${COMPANY.email}`} className="hidden underline-offset-4 hover:underline md:inline">
            {COMPANY.email}
          </a>
          <a
            href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
            className="hidden whitespace-nowrap underline-offset-4 hover:underline md:inline"
          >
            {COMPANY.phone}
          </a>
          <BookingLink
            labels={labels}
            className="bg-black px-4 py-2 text-white transition-colors hover:bg-neutral-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            {c.book}
          </BookingLink>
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
        </nav>
      </header>

      <main className="px-3 sm:px-5 lg:min-h-0 lg:flex-1">
        <h1 className="sr-only">
          {c.title}. {c.lead}
        </h1>

        <div className="grid gap-3 lg:h-full lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)]">
          {c.order.map((id, index) => (
            <SiteTile key={id} id={id} copy={c.sites[id]} index={index} />
          ))}

          <section
            aria-label={c.aboutName}
            style={{ animationDelay: "420ms" }}
            className="tile-in grid bg-[#FFC52E] sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:col-span-7"
          >
            <div className="relative aspect-square sm:aspect-auto">
              <Image
                src="/images/michal-pasternak-photo.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 100vw"
                className="object-cover object-top grayscale mix-blend-multiply"
              />
            </div>
            <div className="flex flex-col p-7 sm:p-10 lg:min-h-0 lg:p-[clamp(1.25rem,3vh,2.5rem)] lg:text-[clamp(0.78rem,1.6vh,1.3rem)]">
              <p className="max-w-md text-base leading-relaxed lg:text-[length:inherit]">{c.about}</p>
              <p className="mt-4 max-w-md text-base leading-relaxed lg:mt-[1.5vh] lg:text-[length:inherit]">{c.also.custom}</p>
              <div className="mt-6 grid max-w-md grid-cols-2 gap-6 text-sm lg:mt-[2vh] lg:text-[length:inherit]">
                {[c.also.code, c.also.talks].map((group) => (
                  <div key={group.title}>
                    <p className="font-bold">{group.title}</p>
                    <ul className="mt-2 space-y-2">
                      {group.links.map(({ label, url }) => (
                        <li key={url}>
                          <a href={url} {...external} className={inline}>
                            {label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-12 lg:pt-4">
                <p style={wide} className="text-[clamp(2.25rem,4.2vw,4.5rem)] lg:text-[clamp(1.6rem,min(3.6vw,5.5vh),6rem)] font-black leading-[0.9] tracking-[-0.035em]">
                  {c.aboutName}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 text-lg font-medium md:hidden">
                  <a href={`mailto:${COMPANY.email}`} className={inline}>
                    {COMPANY.email}
                  </a>
                  <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className={inline}>
                    {COMPANY.phone}
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>

      </main>

      <footer className="flex shrink-0 flex-col gap-2 px-3 py-3 text-sm text-neutral-600 sm:px-5 md:flex-row md:justify-between">
        <p>
          © {new Date().getFullYear()} {COMPANY_LINE}
        </p>
        <p className="flex gap-5">
          <Link href={PRIVACY_PATH[language]} className="hover:text-black">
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
