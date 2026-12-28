import Image from "next/image"
import Link from "next/link"
import { BookingLink } from "@/components/booking-link"
import { Tile, external, wide } from "@/components/tile"
import { ABOUT, ABOUT_PATH, PROFILES } from "@/lib/about"
import { COMPANY, COMPANY_LINE, SITE_URL } from "@/lib/company"
import type { Language } from "@/lib/i18n"
import { PRIVACY_PATH } from "@/lib/privacy"

// lib/i18n is a client module, so its languagePath() cannot be called from this server component.
const home = (language: Language) => (language === "en" ? "/en" : "/")

const inline = "underline decoration-2 underline-offset-4 hover:no-underline"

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
    sameAs: [PROFILES.github.url, PROFILES.x.url],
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
            <div className="relative h-64 shrink-0 poster:h-[32%]">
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
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8 text-base font-medium poster:pt-[2vh] poster:text-[length:inherit]">
                <BookingLink
                  labels={{ title: page.book, close: page.close, language }}
                  className="bg-black px-4 py-2 text-[#FFC52E] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  {page.book}
                </BookingLink>
                <a href={`mailto:${COMPANY.email}`} className={inline}>
                  {COMPANY.email}
                </a>
                <a href={PROFILES.github.url} {...external} className={inline}>
                  {PROFILES.github.label}
                </a>
                <a href={PROFILES.x.url} {...external} data-event="O mnie: X" className={inline}>
                  {PROFILES.x.label}
                </a>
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
