import { NextResponse, type NextRequest } from "next/server"

// A person arriving at "/" with a browser that does not prefer Polish goes to
// /en, unless they picked a language before (cookie set by the switcher).
// Crawlers are never redirected: they index "/" as it is and find /en through
// the hreflang links.
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|headless/i

function prefersPolish(header: string | null) {
  if (!header) return true
  const [first] = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=")
      return { code: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 }
    })
    .sort((a, b) => b.q - a.q)
  return !first || first.code === "pl" || first.code === "*"
}

export function middleware(request: NextRequest) {
  const chosen = request.cookies.get("lang")?.value
  const agent = request.headers.get("user-agent") ?? ""
  const english =
    chosen === "en" || (chosen !== "pl" && !BOT.test(agent) && !prefersPolish(request.headers.get("accept-language")))
  const response = english ? NextResponse.redirect(new URL("/en", request.url), 307) : NextResponse.next()
  // Depends on the visitor, so caches must not share one answer.
  response.headers.set("Vary", "Accept-Language, Cookie")
  return response
}

export const config = { matcher: ["/"] }
