import type { Language } from "@/lib/i18n"
import type { TileCopy, TileLook } from "@/components/tile"

export const SIMULATORS_PATH: Record<Language, string> = { pl: "/symulatory", en: "/en/simulators" }

type Sim = { href: string; host: string; event: string; look: TileLook; copy: TileCopy }

export const SIMULATORS: Record<Language, { title: string; description: string; lead: string; back: string; switchTo: string; sims: Sim[] }> = {
  pl: {
    title: "Symulatory dla anestezjologii i intensywnej terapii",
    description: "Bezpłatne symulatory w przeglądarce: pomiar rzutu serca (PiCCO, LiDCO, FloTrac i metody nieinwazyjne), rekrutacja pęcherzyków w ARDS, CRRT (CVVHDF z cytrynianem) oraz aparat do znieczulenia i przepływ świeżych gazów. Modele 3D, kardiomonitor, dźwięk.",
    lead: "Do nauki, nie do leczenia. Działają w przeglądarce, bez konta.",
    back: "iplweb.pl",
    switchTo: "English",
    sims: [
      {
        href: "https://rzut-serca.iplweb.pl",
        host: "rzut-serca.iplweb.pl",
        event: "Symulator: rzut serca",
        look: { word: "CO", field: "bg-[#E5352B]", ink: "text-white", blend: "mix-blend-multiply grayscale opacity-45" },
        copy: {
          title: "Pomiar rzutu serca",
          text: "Serce i krążenie w 3D, kardiomonitor, PiCCO, LiDCO, FloTrac i metody nieinwazyjne, każda ze swoim błędem. Płyny, katecholaminy, test PLR.",
          image: "/images/sites/rzut-serca.webp",
        },
      },
      {
        href: "https://ards.iplweb.pl",
        host: "ards.iplweb.pl",
        event: "Symulator: ARDS",
        look: { word: "ARDS", field: "bg-[#1F4FD1]", ink: "text-white", blend: "mix-blend-multiply grayscale opacity-50" },
        copy: {
          title: "Rekrutacja pęcherzyków w ARDS",
          text: "Pęcherzyki w 3D, respirator i kardiomonitor. PEEP, manewry rekrutacyjne, pozycja na brzuchu i najważniejsze badania.",
          image: "/images/sites/ards.webp",
        },
      },
      {
        href: "https://crrt.iplweb.pl",
        host: "crrt.iplweb.pl",
        event: "Symulator: CRRT",
        look: { word: "CRRT", field: "bg-[#0D6B87]", ink: "text-white", blend: "mix-blend-multiply grayscale opacity-50" },
        copy: {
          title: "CRRT: CVVHDF z cytrynianem",
          text: "Aparat, filtr i worki. Hiponatremia, hipernatremia, hiperkaliemia: zmieniasz skład worków i widzisz na wykresach, co dzieje się u pacjenta. Alarmy z dźwiękiem.",
          image: "/images/sites/crrt.webp",
        },
      },
      {
        href: "https://anest.iplweb.pl",
        host: "anest.iplweb.pl",
        event: "Symulator: aparat do znieczulenia",
        look: { word: "FGF", field: "bg-[#0E8A5F]", ink: "text-white", blend: "mix-blend-multiply grayscale opacity-50" },
        copy: {
          title: "Aparat do znieczulenia: przepływ świeżych gazów",
          text: "Układ okrężny, rotametry i parownik. Wysokie, niskie i minimalne przepływy, sewofluran i desfluran: widzisz, jak frakcja wdechowa odstaje od nastawy i gdzie ucieka gaz. SpO₂ z dźwiękiem.",
          image: "/images/sites/anest.webp",
        },
      },
    ],
  },
  en: {
    title: "Simulators for anaesthesia and intensive care",
    description: "Free browser simulators: cardiac output monitoring (PiCCO, LiDCO, FloTrac and non-invasive methods), alveolar recruitment in ARDS, CRRT (CVVHDF with citrate) and the anaesthesia machine with fresh gas flow. 3D models, bedside monitor, sound.",
    lead: "For teaching, not for treatment. They run in the browser, no account needed.",
    back: "iplweb.pl",
    switchTo: "Polski",
    sims: [
      {
        href: "https://rzut-serca.iplweb.pl/en/",
        host: "rzut-serca.iplweb.pl",
        event: "Symulator: rzut serca",
        look: { word: "CO", field: "bg-[#E5352B]", ink: "text-white", blend: "mix-blend-multiply grayscale opacity-45" },
        copy: {
          title: "Cardiac output monitoring",
          text: "Heart and circulation in 3D, a bedside monitor, PiCCO, LiDCO, FloTrac and non-invasive methods, each with its own error. Fluids, catecholamines, passive leg raising.",
          image: "/images/sites/rzut-serca.webp",
        },
      },
      {
        href: "https://ards.iplweb.pl",
        host: "ards.iplweb.pl",
        event: "Symulator: ARDS",
        look: { word: "ARDS", field: "bg-[#1F4FD1]", ink: "text-white", blend: "mix-blend-multiply grayscale opacity-50" },
        copy: {
          title: "Alveolar recruitment in ARDS",
          text: "Alveoli in 3D, a ventilator and a bedside monitor. PEEP, recruitment manoeuvres, prone position and the key trials. Site in Polish.",
          image: "/images/sites/ards.webp",
        },
      },
      {
        href: "https://crrt.iplweb.pl/en/",
        host: "crrt.iplweb.pl",
        event: "Symulator: CRRT",
        look: { word: "CRRT", field: "bg-[#0D6B87]", ink: "text-white", blend: "mix-blend-multiply grayscale opacity-50" },
        copy: {
          title: "CRRT: CVVHDF with citrate",
          text: "Machine, filter and bags. Hyponatraemia, hypernatraemia, hyperkalaemia: change the bag composition and watch the patient respond on the charts. Audible alarms.",
          image: "/images/sites/crrt.webp",
        },
      },
      {
        href: "https://anest.iplweb.pl",
        host: "anest.iplweb.pl",
        event: "Symulator: aparat do znieczulenia",
        look: { word: "FGF", field: "bg-[#0E8A5F]", ink: "text-white", blend: "mix-blend-multiply grayscale opacity-50" },
        copy: {
          title: "Anaesthesia machine: fresh gas flow",
          text: "Circle system, rotameters and a vaporizer. High, low and minimal flow, sevoflurane and desflurane: see how the inspired fraction lags behind the dial and where the gas goes. SpO₂ with sound. Site in Polish.",
          image: "/images/sites/anest.webp",
        },
      },
    ],
  },
}
