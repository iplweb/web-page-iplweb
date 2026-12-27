import type { Metadata } from "next"
import { SimulatorsPage } from "@/components/simulators-page"
import { SIMULATORS, SIMULATORS_PATH } from "@/lib/simulators"

export const metadata: Metadata = {
  title: SIMULATORS.pl.title,
  description: SIMULATORS.pl.description,
  alternates: {
    canonical: SIMULATORS_PATH.pl,
    languages: { pl: SIMULATORS_PATH.pl, en: SIMULATORS_PATH.en, "x-default": SIMULATORS_PATH.pl },
  },
}

export default function Page() {
  return <SimulatorsPage language="pl" />
}
