import Link from "next/link"
import type { Language } from "@/lib/i18n"
import { PRIVACY } from "@/lib/privacy"

export function PrivacyPage({ language }: { language: Language }) {
  const page = PRIVACY[language]
  return (
    <main lang={language} className="container mx-auto max-w-3xl px-4 py-16">
      <Link href={language === "en" ? "/en" : "/"} className="text-sm text-muted-foreground hover:text-primary">
        {page.back}
      </Link>
      <h1 className="mt-6 text-4xl font-bold">{page.title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">{page.updated}</p>
      {page.sections.map(({ title, paragraphs }) => (
        <section key={title} className="mt-10">
          <h2 className="text-xl font-semibold">{title}</h2>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </main>
  )
}
