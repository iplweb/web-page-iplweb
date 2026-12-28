import Image from "next/image"
import Link from "next/link"
import { BookingLink } from "@/components/booking-link"
import { Tile, external, wide } from "@/components/tile"
import { Mail } from "lucide-react"
import { ABOUT, ABOUT_PATH, ACCOUNTS } from "@/lib/about"
import { COMPANY, COMPANY_LINE, SITE_URL } from "@/lib/company"
import type { Language } from "@/lib/i18n"
import { PRIVACY_PATH } from "@/lib/privacy"

// lib/i18n is a client module, so its languagePath() cannot be called from this server component.
const home = (language: Language) => (language === "en" ? "/en" : "/")

// Square buttons next to "Book a call": an outline instead of the black fill, so the call stays first.
const button =
  "inline-flex items-center gap-2 border-2 border-black px-3 py-[calc(0.5rem-2px)] poster:px-[0.65em] poster:py-[calc(0.4em-2px)] hover:bg-black hover:text-[#FFC52E] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black"

// Brand marks (lucide-react does not keep brand icons). Paths: Simple Icons, CC0.
const MARKS = {
  github: {
    title: "GitHub",
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  x: {
    title: "X",
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
}

function Mark({ site }: { site: keyof typeof MARKS }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-[1.1em] shrink-0 fill-current">
      <path d={MARKS[site].path} />
    </svg>
  )
}

// About me: the yellow field with the photo on the left (who), four poster tiles on the right (what).
// Same language of form as the home page and the simulators page.
export function AboutPage({ language }: { language: Language }) {
  const page = ABOUT[language]
  const other: Language = language === "pl" ? "en" : "pl"
  // What search engines read about the person. Only facts shown on the page.
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}${ABOUT_PATH.pl}#person`,
    name: page.name,
    description: page.description,
    url: `${SITE_URL}${ABOUT_PATH[language]}`,
    image: `${SITE_URL}/images/michal-pasternak-photo.jpg`,
    email: COMPANY.email,
    worksFor: { "@id": `${SITE_URL}/#organization` },
    sameAs: ACCOUNTS.map((account) => account.url),
  }
  return (
    <div lang={language} className="flex min-h-dvh flex-col bg-white font-[family-name:var(--font-archivo)] text-black poster:h-dvh poster:overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <header className="flex shrink-0 items-center justify-between gap-4 px-3 py-3 sm:px-5">
        <Link href={home(language)} aria-label="iplweb" className="rounded-sm focus-visible:outline focus-visible:outline-2">
          <Image src="/images/ipl-logo-poziome-small.png" alt="iplweb" width={160} height={50} className="h-8 w-auto" priority />
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium sm:gap-6">
          <Link href={home(language)} className="underline-offset-4 hover:underline">
            ← {page.back}
          </Link>
          <Link href={ABOUT_PATH[other]} hrefLang={other} lang={other} className="underline-offset-4 hover:underline">
            {page.switchTo}
          </Link>
        </nav>
      </header>
      <main className="flex min-h-0 flex-1 flex-col px-3 poster:px-5">
        <div className="grid min-h-0 flex-1 gap-3 sm:grid-cols-2 poster:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,4fr)] poster:grid-rows-2">
          <section className="tile-in flex flex-col bg-[#FFC52E] sm:col-span-2 poster:col-span-1 poster:row-span-2 poster:min-h-0">
            <div className="relative h-64 shrink-0 poster:h-[30%]">
              <Image
                src="/images/michal-pasternak-photo.jpg"
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) and (min-height: 640px) 40vw, 100vw"
                className="object-cover object-[50%_22%] grayscale mix-blend-multiply"
              />
            </div>
            {/* On a low window the text scrolls inside the field instead of being cut by the page edge. */}
            <div className="flex flex-1 flex-col p-7 sm:p-10 poster:min-h-0 poster:overflow-y-auto poster:p-[clamp(1.25rem,3vh,2.5rem)] poster:text-[clamp(0.8rem,1.7vh,1.3rem)]">
              <h1 style={wide} className="text-[clamp(2.25rem,9vw,4.5rem)] font-black leading-[0.9] tracking-[-0.035em] poster:text-[clamp(1.8rem,min(3.4vw,6vh),5.5rem)]">
                {page.name}
              </h1>
              <p className="mt-3 text-lg font-bold poster:mt-[1.2vh] poster:text-[1.15em]">{page.role}</p>
              {page.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 max-w-xl text-base leading-relaxed poster:mt-[1.5vh] poster:text-[length:inherit]">
                  {paragraph}
                </p>
              ))}
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-8 text-base font-medium poster:gap-[0.45em] poster:pt-[2vh] poster:text-[0.92em]">
                <BookingLink
                  labels={{ title: page.book, close: page.close, language }}
                  className="inline-flex items-center bg-black px-4 py-2 text-[#FFC52E] poster:px-[0.8em] poster:py-[0.4em] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  {page.book}
                </BookingLink>
                <a href={`mailto:${COMPANY.email}`} className={button}>
                  <Mail aria-hidden className="size-[1.1em] shrink-0" />
                  {COMPANY.email}
                </a>
                {ACCOUNTS.map((account) => (
                  <a
                    key={account.url}
                    href={account.url}
                    {...external}
                    data-event={account.event}
                    aria-label={`${MARKS[account.site].title}: ${account.name}`}
                    className={button}
                  >
                    <Mark site={account.site} />
                    {account.name}
                  </a>
                ))}
              </div>
            </div>
          </section>
          {page.ways.map((way, index) => (
            <Tile key={way.href} href={way.href} label={way.label} copy={way.copy} look={way.look} index={index + 1} event={way.event} compact className="!w-auto !max-w-none min-h-[45vh] poster:min-h-0" />
          ))}
        </div>
      </main>
      <footer className="flex shrink-0 flex-wrap justify-between gap-2 px-3 py-3 text-sm text-neutral-600 sm:px-5">
        <p>
          © {new Date().getFullYear()} {COMPANY_LINE}
        </p>
        <Link href={PRIVACY_PATH[language]} className="hover:text-black">
          {page.privacy}
        </Link>
      </footer>
    </div>
  )
}
