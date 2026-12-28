import Image from "next/image"
import Link from "next/link"
import { Tile } from "@/components/tile"
import { COMPANY_LINE } from "@/lib/company"
import type { Language } from "@/lib/i18n"
import { PRIVACY_PATH } from "@/lib/privacy"
import { SIMULATORS, SIMULATORS_PATH } from "@/lib/simulators"

// lib/i18n is a client module, so its languagePath() cannot be called from this server component.
const home = (language: Language) => (language === "en" ? "/en" : "/")

// The simulators: poster tiles in three columns and two rows (six sites), same language of form as the home page.
export function SimulatorsPage({ language }: { language: Language }) {
  const page = SIMULATORS[language]
  const other: Language = language === "pl" ? "en" : "pl"
  return (
    <div lang={language} className="flex min-h-dvh flex-col bg-white font-[family-name:var(--font-archivo)] text-black poster:h-dvh poster:overflow-hidden">
      <header className="flex shrink-0 items-center justify-between gap-4 px-3 py-3 sm:px-5">
        <Link href={home(language)} aria-label="iplweb" className="rounded-sm focus-visible:outline focus-visible:outline-2">
          <Image src="/images/ipl-logo-poziome-small.png" alt="iplweb" width={160} height={50} className="h-8 w-auto" priority />
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium sm:gap-6">
          <Link href={home(language)} className="underline-offset-4 hover:underline">
            ← {page.back}
          </Link>
          <Link href={SIMULATORS_PATH[other]} hrefLang={other} lang={other} className="underline-offset-4 hover:underline">
            {page.switchTo}
          </Link>
        </nav>
      </header>
      <main className="flex min-h-0 flex-1 flex-col px-3 poster:px-5">
        <h1 className="sr-only">{page.title}</h1>
        <div className="grid min-h-0 flex-1 gap-3 sm:grid-cols-2 poster:grid-cols-3 poster:grid-rows-2">
          {page.sims.map((sim, index) => (
            <Tile key={sim.host} href={sim.href} label={sim.host} copy={sim.copy} look={sim.look} index={index} event={sim.event} compact className="!w-auto !max-w-none min-h-[60vh] poster:min-h-0" />
          ))}
        </div>
      </main>
      <footer className="flex shrink-0 flex-wrap justify-between gap-2 px-3 py-3 text-sm text-neutral-600 sm:px-5">
        <p>{page.lead}</p>
        <p className="flex gap-5">
          <span>© {new Date().getFullYear()} {COMPANY_LINE}</span>
          <Link href={PRIVACY_PATH[language]} className="hover:text-black">
            {language === "pl" ? "Polityka prywatności" : "Privacy policy"}
          </Link>
        </p>
      </footer>
    </div>
  )
}
