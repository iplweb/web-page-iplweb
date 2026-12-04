import type { Metadata } from "next"
import Link from "next/link"
import { COMPANY, COMPANY_LINE } from "@/lib/company"

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description: "Jakie dane zbiera strona iplweb.pl, po co i jak długo je przechowujemy.",
  alternates: { canonical: "/prywatnosc" },
}

// Keep in step with what the site really loads (app/layout.tsx, components/booking-link.tsx, lib/i18n.tsx, middleware.ts).
const SECTIONS: { title: string; paragraphs: string[] }[] = [
  {
    title: "Administrator",
    paragraphs: [
      `Administratorem danych osobowych zbieranych przez stronę iplweb.pl jest ${COMPANY_LINE}, e-mail ${COMPANY.email}. We wszystkich sprawach dotyczących danych prosimy pisać na ten adres.`,
    ],
  },
  {
    title: "Ciasteczka",
    paragraphs: [
      "Strona zapisuje jedno ciasteczko, „lang”, i tylko wtedy, gdy przełączysz język strony. Pamięta ono wybór przez rok, żeby strona nie zmieniała języka według ustawień przeglądarki. Służy wyłącznie do działania funkcji, o którą sam prosisz, więc nie wymaga zgody.",
      "Strona nie używa ciasteczek reklamowych ani analitycznych i nie śledzi odwiedzających między stronami internetowymi. Dlatego nie wyświetlamy okna zgody na ciasteczka.",
    ],
  },
  {
    title: "Statystyki odwiedzin",
    paragraphs: [
      "Liczymy odwiedziny narzędziem Plausible Analytics (Plausible Insights OÜ, Estonia, serwery w UE) oraz Vercel Web Analytics (Vercel Inc., USA). Oba działają bez ciasteczek i pokazują nam tylko zbiorcze dane: które części strony są czytane, skąd przychodzą odwiedzający, z jakiego kraju i urządzenia. Nie łączymy tych danych z osobami.",
      "Podstawą jest nasz prawnie uzasadniony interes, czyli wiedza, które treści są przydatne (art. 6 ust. 1 lit. f RODO).",
    ],
  },
  {
    title: "Hosting",
    paragraphs: [
      "Strona działa na serwerach Vercel Inc. (USA). Przy każdym wejściu serwer otrzymuje techniczne dane połączenia, m.in. adres IP i rodzaj przeglądarki, i krótko przechowuje je w dziennikach, aby dostarczyć stronę i chronić ją przed nadużyciami (art. 6 ust. 1 lit. f RODO). Vercel przetwarza te dane w naszym imieniu. Przekazanie poza EOG odbywa się na podstawie zabezpieczeń przewidzianych w RODO (standardowe klauzule umowne).",
    ],
  },
  {
    title: "Umawianie spotkań",
    paragraphs: [
      "Przycisk „Umów spotkanie” otwiera stronę rezerwacji Google Kalendarza. Dopiero po kliknięciu przeglądarka łączy się z Google. Dane wpisane w formularzu rezerwacji (imię, adres e-mail) trafiają do nas przez Google, a Google przetwarza je także na własnych zasadach opisanych w polityce prywatności Google. Dane z rezerwacji wykorzystujemy, aby przeprowadzić rozmowę (art. 6 ust. 1 lit. b RODO).",
    ],
  },
  {
    title: "Poczta i telefon",
    paragraphs: [
      "Wiadomości e-mail trafiają do skrzynki obsługiwanej przez Google (Google Workspace). Korespondencję i rozmowy wykorzystujemy, aby odpowiedzieć i przygotować ofertę (art. 6 ust. 1 lit. b RODO) oraz utrzymywać kontakt (art. 6 ust. 1 lit. f RODO).",
      "Jeśli nie zawrzemy umowy, usuwamy korespondencję po 12 miesiącach. Gdy umowa dojdzie do skutku, przechowujemy ją przez czas umowy i okres wymagany przepisami, np. podatkowymi.",
    ],
  },
  {
    title: "Twoje prawa",
    paragraphs: [
      "Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przeniesienia, a także prawo sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).",
      "Podanie danych jest dobrowolne. Nie podejmujemy decyzji w sposób zautomatyzowany i nie profilujemy odwiedzających.",
    ],
  },
]

export default function PrywatnoscPage() {
  return (
    <main lang="pl" className="container mx-auto max-w-3xl px-4 py-16">
      <Link href="/" className="text-sm text-muted-foreground hover:text-primary">
        ← iplweb.pl
      </Link>
      <h1 className="mt-6 text-4xl font-bold">Polityka prywatności</h1>
      <p className="mt-3 text-sm text-muted-foreground">Stan na 5 grudnia 2026 r.</p>
      {SECTIONS.map(({ title, paragraphs }) => (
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
