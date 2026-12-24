import { COMPANY, COMPANY_LINE } from "@/lib/company"
import type { Language } from "@/lib/i18n"

type Section = { title: string; paragraphs: string[] }

// Keep in step with what the site really loads (app/layout.tsx, components/booking-link.tsx, lib/i18n.tsx, middleware.ts).
const PL: Section[] = [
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
      "Liczymy odwiedziny narzędziem Vercel Web Analytics (Vercel Inc., USA). Działa bez ciasteczek i pokazuje nam tylko zbiorcze dane: które części strony są czytane, skąd przychodzą odwiedzający, z jakiego kraju i urządzenia. Liczymy też kliknięcia przycisków i linków, np. „Umów rozmowę” albo e-mail: sam fakt kliknięcia i stronę. Nie łączymy tych danych z osobami.",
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

const EN: Section[] = [
  {
    title: "Controller",
    paragraphs: [
      `The controller of personal data collected through iplweb.pl is ${COMPANY_LINE} (Poland), e-mail ${COMPANY.email}. Please write to this address about anything concerning your data.`,
    ],
  },
  {
    title: "Cookies",
    paragraphs: [
      "The site sets a single cookie, “lang”, and only when you switch the site's language. It remembers that choice for a year, so the site does not change language based on your browser settings. It only makes a feature you asked for work, so it needs no consent.",
      "The site uses no advertising or analytics cookies and does not track visitors across websites. That is why there is no cookie consent banner.",
    ],
  },
  {
    title: "Visit statistics",
    paragraphs: [
      "We count visits with Vercel Web Analytics (Vercel Inc., USA). It works without cookies and shows us only aggregate data: which parts of the site are read, where visitors come from, and from which country and device. We also count clicks on buttons and links, such as “Book a call” or e-mail: only the click and the page. We do not link this data to individuals.",
      "The legal basis is our legitimate interest in knowing which content is useful (Art. 6(1)(f) GDPR).",
    ],
  },
  {
    title: "Hosting",
    paragraphs: [
      "The site runs on servers of Vercel Inc. (USA). On every visit the server receives technical connection data, such as the IP address and browser type, and keeps it briefly in logs to deliver the site and protect it from abuse (Art. 6(1)(f) GDPR). Vercel processes this data on our behalf. Transfers outside the EEA rely on the safeguards provided for in the GDPR (standard contractual clauses).",
    ],
  },
  {
    title: "Booking a call",
    paragraphs: [
      "The “Book a call” button opens a Google Calendar booking page. Your browser connects to Google only after you click it. The details you enter in the booking form (name, e-mail address) reach us through Google, and Google also processes them under its own privacy policy. We use booking details to hold the call (Art. 6(1)(b) GDPR).",
    ],
  },
  {
    title: "E-mail and phone",
    paragraphs: [
      "E-mail is handled by Google (Google Workspace). We use correspondence and calls to reply and prepare an offer (Art. 6(1)(b) GDPR) and to stay in touch (Art. 6(1)(f) GDPR).",
      "If no contract follows, we delete the correspondence after 12 months. If a contract is signed, we keep it for the term of the contract and for the period required by law, for example tax law.",
    ],
  },
  {
    title: "Your rights",
    paragraphs: [
      "You have the right to access your data, to have it corrected, erased or restricted, to data portability, and to object to processing based on legitimate interest. You may also lodge a complaint with the Polish data protection authority, the President of the Personal Data Protection Office (ul. Stawki 2, 00-193 Warsaw, Poland), or with the supervisory authority in your country.",
      "Providing data is voluntary. We do not make automated decisions and do not profile visitors.",
    ],
  },
]

export const PRIVACY: Record<Language, { title: string; description: string; updated: string; back: string; sections: Section[] }> = {
  pl: {
    title: "Polityka prywatności",
    description: "Jakie dane zbiera strona iplweb.pl, po co i jak długo je przechowujemy.",
    updated: "Stan na 22 grudnia 2026 r.",
    back: "← iplweb.pl",
    sections: PL,
  },
  en: {
    title: "Privacy policy",
    description: "What data iplweb.pl collects, why, and how long we keep it.",
    updated: "As of 22 December 2026",
    back: "← iplweb.pl/en",
    sections: EN,
  },
}

export const PRIVACY_PATH: Record<Language, string> = { pl: "/prywatnosc", en: "/en/privacy" }
