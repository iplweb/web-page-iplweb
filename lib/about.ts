import type { Language } from "@/lib/i18n"
import type { TileCopy, TileLook } from "@/components/tile"
import { SIMULATORS_PATH } from "@/lib/simulators"

// The "about me" page: where a person who wants to check who Michał Pasternak is lands
// (the link in social profiles). Who, what he does, four ways further.
export const ABOUT_PATH: Record<Language, string> = { pl: "/michal", en: "/en/michal" }

export const PROFILES = {
  github: { label: "github.com/mpasternak", url: "https://github.com/mpasternak" },
  x: { label: "x.com/mpasternak79", url: "https://x.com/mpasternak79" },
}

// Buttons under the text: an icon and the account name. `event` only where site-events.tsx
// does not count the click by itself (it counts GitHub links).
export const ACCOUNTS: { site: "github" | "x"; name: string; url: string; event?: string }[] = [
  { site: "github", name: "mpasternak", url: PROFILES.github.url },
  { site: "github", name: "iplweb", url: "https://github.com/iplweb" },
  { site: "github", name: "fidmaa", url: "https://github.com/fidmaa" },
  { site: "x", name: "mpasternak79", url: PROFILES.x.url, event: "O mnie: X" },
]

// `event`: the name counted in Vercel Web Analytics, the same in both languages.
type Way = { href: string; label: string; event: string; look: TileLook; copy: TileCopy }

type About = {
  name: string
  role: string
  description: string
  paragraphs: string[]
  book: string
  close: string
  back: string
  switchTo: string
  privacy: string
  ways: Way[]
}

const multiply = "mix-blend-multiply grayscale"

export const ABOUT: Record<Language, About> = {
  pl: {
    name: "Michał Pasternak",
    role: "Systemy dla nauki i medycyny",
    description:
      "Michał Pasternak, iplweb: systemy dla nauki i medycyny. Autor Bibliografii Publikacji Pracowników (BPP), wdrożenia DSpace dla uczelni, AI w medycynie, bezpłatne symulatory do nauki anestezjologii i intensywnej terapii.",
    paragraphs: [
      "Pod marką iplweb piszę i utrzymuję systemy dla uczelni, bibliotek i szpitali: od pomysłu, przez wdrożenie, po lata utrzymania.",
      "Zajmuję się też sztuczną inteligencją w medycynie: przetwarzaniem tekstów medycznych i wsparciem decyzji w anestezjologii i intensywnej terapii.",
      "Po godzinach buduję bezpłatne symulatory do nauki anestezjologii i intensywnej terapii. Uwagi mile widziane.",
    ],
    book: "Umów spotkanie",
    close: "Zamknij",
    back: "iplweb.pl",
    switchTo: "English",
    privacy: "Polityka prywatności",
    ways: [
      {
        href: "https://bpp.iplweb.pl",
        label: "bpp.iplweb.pl",
        event: "O mnie: BPP",
        look: { word: "BPP", field: "bg-[#F9992A]", ink: "text-black", blend: `${multiply} opacity-35` },
        copy: {
          title: "Bibliografia Publikacji Pracowników",
          text: "Dorobek naukowy uczelni: PBN, punkty, sloty, ewaluacja. Otwarty kod, rozwijany od 2004 roku.",
          image: "/images/sites/bpp.webp",
        },
      },
      {
        href: "https://dspace.iplweb.pl",
        label: "dspace.iplweb.pl",
        event: "O mnie: DSpace",
        look: { word: "DSpace", field: "bg-[#1F4FD1]", ink: "text-white", blend: `${multiply} opacity-50` },
        copy: {
          title: "Repozytoria DSpace",
          text: "Instalacja DSpace 10, migracja, wygląd uczelni, WCAG i stała opieka.",
          image: "/images/sites/dspace.webp",
        },
      },
      {
        href: SIMULATORS_PATH.pl,
        label: `iplweb.pl${SIMULATORS_PATH.pl}`,
        event: "O mnie: symulatory",
        look: { word: "SIM", field: "bg-[#E5352B]", ink: "text-white", blend: `${multiply} opacity-45` },
        copy: {
          title: "Symulatory dla anestezjologii",
          text: "Sześć symulatorów w przeglądarce, bez konta. Do nauki, nie do leczenia.",
          image: "/images/sites/sim.webp",
        },
      },
      {
        href: "https://ai.iplweb.pl",
        label: "ai.iplweb.pl",
        event: "O mnie: AI",
        look: { word: "AI", field: "bg-black", ink: "text-white", blend: "mix-blend-screen invert grayscale opacity-35" },
        copy: {
          title: "AI w medycynie",
          text: "Teksty medyczne i wsparcie decyzji w anestezjologii i intensywnej terapii.",
          image: "/images/sites/ai.webp",
        },
      },
    ],
  },
  en: {
    name: "Michał Pasternak",
    role: "Systems for science and medicine",
    description:
      "Michał Pasternak, iplweb (Poland): systems for science and medicine. Author of the Employee Publications Bibliography (BPP), DSpace repositories for universities, AI in medicine, free simulators for teaching anaesthesia and intensive care.",
    paragraphs: [
      "Under the iplweb name I write and maintain systems for universities, libraries and hospitals: from the idea, through implementation, to years of maintenance.",
      "I also work on AI in medicine: medical text processing and decision support in anaesthesiology and intensive care.",
      "After hours I build free simulators for teaching anaesthesia and intensive care. Remarks are welcome.",
    ],
    book: "Book a call",
    close: "Close",
    back: "iplweb.pl",
    switchTo: "Polski",
    privacy: "Privacy policy",
    ways: [
      {
        href: "https://bpp.iplweb.pl",
        label: "bpp.iplweb.pl",
        event: "O mnie: BPP",
        look: { word: "BPP", field: "bg-[#F9992A]", ink: "text-black", blend: `${multiply} opacity-35` },
        copy: {
          title: "Employee Publications Bibliography",
          text: "Research output for Polish universities: PBN, evaluation points and slots. Open source, developed since 2004. Site in Polish.",
          image: "/images/sites/bpp.webp",
        },
      },
      {
        href: "https://dspace.iplweb.pl",
        label: "dspace.iplweb.pl",
        event: "O mnie: DSpace",
        look: { word: "DSpace", field: "bg-[#1F4FD1]", ink: "text-white", blend: `${multiply} opacity-50` },
        copy: {
          title: "DSpace repositories",
          text: "DSpace 10 installation, migration, your institution's look, WCAG and ongoing support.",
          image: "/images/sites/dspace-en.webp",
        },
      },
      {
        href: SIMULATORS_PATH.en,
        label: `iplweb.pl${SIMULATORS_PATH.en}`,
        event: "O mnie: symulatory",
        look: { word: "SIM", field: "bg-[#E5352B]", ink: "text-white", blend: `${multiply} opacity-45` },
        copy: {
          title: "Simulators for anaesthesia",
          text: "Six simulators in the browser, no account needed. For teaching, not for treatment.",
          image: "/images/sites/sim.webp",
        },
      },
      {
        href: "https://ai.iplweb.pl",
        label: "ai.iplweb.pl",
        event: "O mnie: AI",
        look: { word: "AI", field: "bg-black", ink: "text-white", blend: "mix-blend-screen invert grayscale opacity-35" },
        copy: {
          title: "AI in medicine",
          text: "Medical text processing and decision support in anaesthesiology and intensive care.",
          image: "/images/sites/ai.webp",
        },
      },
    ],
  },
}
