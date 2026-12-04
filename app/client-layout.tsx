import type React from "react"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { archivo } from "@/lib/fonts"

// The language provider lives in each page (app/page.tsx, app/en/page.tsx),
// because the language comes from the URL.
export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${archivo.variable}`}>{children}</body>
}
