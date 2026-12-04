"use client"

import { createContext, useContext, type ReactNode } from "react"
import { useRouter } from "next/navigation"

export type Language = "pl" | "en"

interface I18nContextType {
  language: Language
  setLanguage: (lang: Language) => void
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

// Set when the visitor switches language, so "/" stops redirecting them by browser language.
export const LANGUAGE_COOKIE = "lang"

export const languagePath = (lang: Language) => (lang === "en" ? "/en" : "/")

// The language comes from the URL ("/" Polish, "/en" English), so the server
// renders the page in that language and search engines index both versions.
export function I18nProvider({ language, children }: { language: Language; children: ReactNode }) {
  const router = useRouter()

  const setLanguage = (lang: Language) => {
    document.cookie = `${LANGUAGE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`
    router.push(languagePath(lang) + window.location.hash)
  }

  return (
    <I18nContext.Provider value={{ language, setLanguage }}>
      <div lang={language}>{children}</div>
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (context === undefined) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return context
}
