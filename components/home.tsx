"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { BookingLink } from "@/components/booking-link"
import { Mark } from "@/components/brand-mark"
import { ABOUT_PATH } from "@/lib/about"
import { COMPANY, COMPANY_LINE } from "@/lib/company"
import { languagePath, useI18n, type Language } from "@/lib/i18n"
import { PRIVACY_PATH } from "@/lib/privacy"
import { SIMULATORS_PATH } from "@/lib/simulators"
import { Tile, external, wide } from "@/components/tile"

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
  sims: SiteCopy
  order: SiteId[]
  aboutName: string
  about: string
  book: string
  close: string
  also: {
    custom: string
    code: { title: string; links: string[] }
    talks: { title: string; links: { label: string; url: string }[] }
  }
  privacy: string
  status: string
  switchTo: string
}

// Shown as buttons: the GitHub mark and the account name.
const GITHUB = ["iplweb", "mpasternak", "fidmaa"]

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
    sims: {
      title: "Symulatory dla anestezjologii",
      text: "Serce, płuca i nerka zastępcza. Do nauki, nie do leczenia.",
      image: "/images/sites/sim.webp",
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
    sims: {
      title: "Simulators for anaesthesia",
      text: "Heart, lungs and renal replacement. For teaching, not for treatment.",
      image: "/images/sites/sim.webp",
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
  "poster:col-span-8 poster:row-span-1",
  "poster:col-span-4 poster:row-span-1",
  "poster:col-span-3 poster:row-span-1",
]

// The simulators tile leads to a page of its own (three sites, one tile).
const SIM_LOOK = { word: "SIM", field: "bg-[#E5352B]", ink: "text-white", blend: "mix-blend-multiply grayscale opacity-45" }

const inline = "underline decoration-2 underline-offset-4 hover:no-underline"
// Square outline buttons on the yellow field, the same as on the "about me" page.
const button =
  "inline-flex items-center gap-[0.45em] border-2 border-black px-[0.6em] py-[0.25em] font-medium hover:bg-black hover:text-[#FFC52E] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black"

export function Home() {
  const { language, setLanguage } = useI18n()
  const c = COPY[language]
  const other: Language = language === "pl" ? "en" : "pl"
  const labels = { title: c.book, close: c.close, language }

  const switcher = (className: string) => (
    <a
      href={languagePath(other)}
      hrefLang={other}
      lang={other}
      onClick={(event) => {
        event.preventDefault()
        setLanguage(other)
      }}
      className={className}
    >
      {c.switchTo}
    </a>
  )

  // Below the wide layout the tiles form a horizontal strip: a mouse wheel
  // scrolls it sideways instead of doing nothing.
  const strip = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = strip.current
    if (!element) return
    const onWheel = (event: WheelEvent) => {
      const sideways = element.scrollWidth > element.clientWidth
      if (!sideways || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      // Let the yellow tile scroll its own text first.
      const inner = (event.target as HTMLElement).closest("section")
      if (inner) {
        const room = event.deltaY > 0 ? inner.scrollHeight - inner.clientHeight - inner.scrollTop : inner.scrollTop
        if (room > 1) return
      }
      event.preventDefault()
      element.scrollLeft += event.deltaY
    }
    element.addEventListener("wheel", onWheel, { passive: false })
    return () => element.removeEventListener("wheel", onWheel)
  }, [])

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-white font-[family-name:var(--font-archivo)] text-black">
      <header className="hidden shrink-0 items-center justify-between px-3 py-3 sm:px-5 poster:flex">
        <Link href={languagePath(language)} aria-label="iplweb" className="rounded-sm focus-visible:outline focus-visible:outline-2">
          <Image src="/images/ipl-logo-poziome-small.png" alt="iplweb" width={160} height={50} className="h-8 w-auto" priority />
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium sm:gap-6">
          <a href={`mailto:${COMPANY.email}`} className="underline-offset-4 hover:underline">
            {COMPANY.email}
          </a>
          <a
            href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
            className="whitespace-nowrap underline-offset-4 hover:underline"
          >
            {COMPANY.phone}
          </a>
          <BookingLink
            labels={labels}
            className="bg-black px-4 py-2 text-white transition-colors hover:bg-neutral-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            {c.book}
          </BookingLink>
          {switcher("rounded-sm underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2")}
        </nav>
      </header>

      <main className="min-h-0 flex-1 poster:px-5">
        <h1 className="sr-only">
          {c.title}. {c.lead}
        </h1>

        <div
          ref={strip}
          className="flex h-full snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain p-3 [scrollbar-width:thin] poster:grid poster:snap-none poster:grid-cols-12 poster:grid-rows-[minmax(0,1fr)_minmax(0,1fr)] poster:overflow-visible poster:p-0"
        >
          {c.order.map((id, index) => (
            <Tile key={id} href={`https://${LOOK[id].host}`} label={LOOK[id].host} copy={c.sites[id]} look={LOOK[id]} index={index} className={PLACE[index]} />
          ))}
          <Tile
            href={SIMULATORS_PATH[language]}
            label={`iplweb.pl${SIMULATORS_PATH[language]}`}
            copy={c.sims}
            look={SIM_LOOK}
            index={3}
            name="sim"
            className="poster:col-span-3 poster:row-span-1"
          />

          <section
            aria-label={c.aboutName}
            style={{ animationDelay: "560ms" }}
            className="tile-in flex flex-col overflow-y-auto bg-[#FFC52E] poster:col-span-6 poster:grid poster:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] poster:overflow-visible w-[85vw] max-w-[34rem] shrink-0 snap-start sm:w-[60vw] poster:w-auto poster:max-w-none"
          >
            {/* The photo and the name lead to the "about me" page; the photo repeats the name link, so it stays out of the tab order. */}
            <Link href={ABOUT_PATH[language]} tabIndex={-1} aria-hidden className="relative block h-[30%] min-h-40 shrink-0 poster:h-auto">
              <Image
                src="/images/michal-pasternak-photo.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) and (min-height: 640px) 20vw, (min-width: 640px) 33vw, 100vw"
                className="object-cover object-[50%_22%] grayscale mix-blend-multiply"
              />
            </Link>
            <div className="flex flex-1 flex-col p-7 sm:p-10 poster:min-h-0 poster:p-[clamp(1.25rem,3vh,2.5rem)] poster:text-[clamp(0.78rem,1.6vh,1.3rem)]">
              <p className="max-w-md text-base leading-relaxed poster:text-[length:inherit]">{c.about}</p>
              <p className="mt-4 max-w-md text-base leading-relaxed poster:mt-[1.5vh] poster:text-[length:inherit]">{c.also.custom}</p>
              <div className="mt-6 grid max-w-md grid-cols-2 gap-6 text-sm poster:mt-[2vh] poster:text-[length:inherit]">
                <div>
                  <p className="font-bold">{c.also.code.title}</p>
                  <ul className="mt-2 flex flex-wrap gap-[0.45em]">
                    {c.also.code.links.map((name) => (
                      <li key={name}>
                        <a href={`https://github.com/${name}`} {...external} aria-label={`GitHub: ${name}`} className={button}>
                          <Mark site="github" />
                          {name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-bold">{c.also.talks.title}</p>
                  <ul className="mt-2 space-y-2">
                    {c.also.talks.links.map(({ label, url }) => (
                      <li key={url}>
                        <a href={url} {...external} className={inline}>
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-auto pt-8 poster:pt-4">
                <p style={wide} className="text-[clamp(1.5rem,6.5vw,2.5rem)] poster:text-[clamp(1.1rem,min(2.1vw,3.6vh),3.5rem)] font-black leading-none tracking-[-0.035em]">
                  <Link
                    href={ABOUT_PATH[language]}
                    data-event="O mnie"
                    className="group/name inline-flex items-center gap-[0.4em] bg-black px-[0.55em] py-[0.4em] text-[#FFC52E] transition-colors hover:bg-neutral-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black"
                  >
                    {c.aboutName}
                    <span aria-hidden className="inline-block transition-transform duration-300 group-hover/name:translate-x-1">
                      →
                    </span>
                  </Link>
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-base font-medium poster:hidden">
                  <BookingLink labels={labels} className="bg-black px-4 py-2 text-[#FFC52E]">
                    {c.book}
                  </BookingLink>
                  <a href={`mailto:${COMPANY.email}`} className={inline}>
                    {COMPANY.email}
                  </a>
                  <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className={inline}>
                    {COMPANY.phone}
                  </a>
                </div>
                <div className="mt-6 space-y-2 text-sm poster:hidden">
                  <p>{COMPANY_LINE}</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-1">
                    {switcher("underline underline-offset-4")}
                    <Link href={PRIVACY_PATH[language]} className="underline underline-offset-4">
                      {c.privacy}
                    </Link>
                    <a href="https://status.iplweb.pl" {...external} className="underline underline-offset-4">
                      {c.status}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

      </main>

      <footer className="hidden shrink-0 justify-between gap-2 px-3 py-3 text-sm text-neutral-600 sm:px-5 poster:flex">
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
