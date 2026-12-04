import { Archivo } from "next/font/google"

// Archivo with its width axis: the wide, heavy cut sets the poster wordmarks,
// the normal width the text.
export const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
})
