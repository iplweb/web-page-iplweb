import { Home } from "@/components/home"
import { I18nProvider } from "@/lib/i18n"

export default function Page() {
  return (
    <I18nProvider language="pl">
      <Home />
    </I18nProvider>
  )
}
