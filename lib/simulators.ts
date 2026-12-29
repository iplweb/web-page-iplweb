import type { Language } from "@/lib/i18n"
import type { TileCopy, TileLook } from "@/components/tile"

export const SIMULATORS_PATH: Record<Language, string> = { pl: "/symulatory", en: "/en/simulators" }

type Sim = { href: string; host: string; event: string; look: TileLook; copy: TileCopy }

export const SIMULATORS: Record<Language, { title: string; description: string; card: string; lead: string; back: string; switchTo: string; sims: Sim[] }> = {
  pl: {
    title: "Symulatory dla anestezjologii i intensywnej terapii",
    description: "Bezpłatne symulatory w przeglądarce: pomiar rzutu serca (PiCCO, LiDCO, FloTrac i metody nieinwazyjne), rekrutacja pęcherzyków w ARDS, CRRT (CVVHDF z cytrynianem), aparat do znieczulenia i przepływ świeżych gazów, igła podpajęczynówkowa na modelu kręgosłupa lędźwiowego oraz wkłucie podobojczykowe bez USG. Modele 3D, kardiomonitor, dźwięk.",
    // Link preview text: short, because X and Facebook cut it after two lines.
    card: "Bezpłatne symulatory w przeglądarce: rzut serca, ARDS, CRRT, aparat do znieczulenia, igła podpajęczynówkowa i wkłucie podobojczykowe. Do nauki, nie do leczenia.",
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
      {
        href: "https://spinal.iplweb.pl",
        host: "spinal.iplweb.pl",
        event: "Symulator: igła podpajęczynówkowa",
        look: { word: "PP", field: "bg-[#7A3FB8]", ink: "text-white", blend: "mix-blend-multiply grayscale opacity-50" },
        copy: {
          title: "Igła podpajęczynówkowa: kręgosłup lędźwiowy w 3D",
          text: "Kręgi z atlasu anatomicznego, więzadła, worek oponowy, ogon koński i naczynia. Prowadzisz igłę i widzisz, co leży na jej torze i co widać z jej końca. Wygięcie pleców, skolioza, wyrośla kostne, skostniałe więzadła.",
          image: "/images/sites/spinal.webp",
        },
      },
      {
        href: "https://cvc.iplweb.pl",
        host: "cvc.iplweb.pl",
        event: "Symulator: wkłucie podobojczykowe",
        look: { word: "CVC", field: "bg-[#B4531F]", ink: "text-white", blend: "mix-blend-multiply grayscale opacity-50" },
        copy: {
          title: "Wkłucie podobojczykowe bez USG",
          text: "Obojczyk, żebra, żyła i tętnica podobojczykowa, opłucna, mięśnie i skóra z atlasu anatomicznego. Prowadzisz igłę ze strzykawką i widzisz, co leży na jej torze, co się aspiruje i co widać z jej końca.",
          image: "/images/sites/cvc.webp",
        },
      },
    ],
  },
  en: {
    title: "Simulators for anaesthesia and intensive care",
    description: "Free browser simulators: cardiac output monitoring (PiCCO, LiDCO, FloTrac and non-invasive methods), alveolar recruitment in ARDS, CRRT (CVVHDF with citrate), the anaesthesia machine with fresh gas flow, a spinal needle on a model of the lumbar spine, and landmark-guided subclavian vein puncture. 3D models, bedside monitor, sound.",
    card: "Free browser simulators: cardiac output, ARDS, CRRT, the anaesthesia machine, a spinal needle and subclavian vein puncture. For teaching, not for treatment.",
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
        href: "https://anest.iplweb.pl/en/",
        host: "anest.iplweb.pl",
        event: "Symulator: aparat do znieczulenia",
        look: { word: "FGF", field: "bg-[#0E8A5F]", ink: "text-white", blend: "mix-blend-multiply grayscale opacity-50" },
        copy: {
          title: "Anaesthesia machine: fresh gas flow",
          text: "Circle system, rotameters and a vaporizer. High, low and minimal flow, sevoflurane and desflurane: see how the inspired fraction lags behind the dial and where the gas goes. SpO₂ with sound.",
          image: "/images/sites/anest.webp",
        },
      },
      {
        href: "https://spinal.iplweb.pl/en/",
        host: "spinal.iplweb.pl",
        event: "Symulator: igła podpajęczynówkowa",
        look: { word: "SPINAL", field: "bg-[#7A3FB8]", ink: "text-white", blend: "mix-blend-multiply grayscale opacity-50" },
        copy: {
          title: "Spinal needle: the lumbar spine in 3D",
          text: "Vertebrae from an anatomical atlas, ligaments, dural sac, cauda equina and vessels. Guide the needle and see what lies in its path and what the tip sees. Back flexion, scoliosis, osteophytes, ossified ligaments.",
          image: "/images/sites/spinal.webp",
        },
      },
      {
        href: "https://cvc.iplweb.pl/en/",
        host: "cvc.iplweb.pl",
        event: "Symulator: wkłucie podobojczykowe",
        look: { word: "CVC", field: "bg-[#B4531F]", ink: "text-white", blend: "mix-blend-multiply grayscale opacity-50" },
        copy: {
          title: "Subclavian line without ultrasound",
          text: "Clavicle, ribs, subclavian vein and artery, pleura, muscles and skin from an anatomical atlas. Guide the needle and syringe and see what lies in its path, what you aspirate and what the tip sees.",
          image: "/images/sites/cvc.webp",
        },
      },
    ],
  },
}
