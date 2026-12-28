import Image from "next/image"
import Link from "next/link"

// One poster tile: a colour field, the site's screenshot under the colour as texture,
// and a huge word cropped by the edge. Used on the home page and on the simulators page.

export type TileCopy = { title: string; text: string; image: string }
export type TileLook = { word: string; field: string; ink: string; blend: string }

export const external = { target: "_blank", rel: "noopener noreferrer" } as const
export const wide = { fontStretch: "125%" } as const
const focus = "focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-8px]"

type Props = {
  href: string
  label: string
  copy: TileCopy
  look: TileLook
  index: number
  className?: string
  name?: string
  event?: string
  // Half-height tile (two rows of tiles on one screen): smaller type, so the title, text and word all fit.
  compact?: boolean
}

export function Tile({ href, label, copy, look, index, className = "", name, event, compact = false }: Props) {
  const title = compact ? "poster:text-[clamp(1.1rem,min(1.9vw,2.9vh),2.4rem)]" : "poster:text-[clamp(1.25rem,min(2.2vw,3.4vh),3rem)]"
  const text = compact ? "poster:mt-1.5 poster:text-[clamp(0.75rem,1.55vh,1.15rem)] poster:leading-snug" : "poster:mt-2 poster:text-[clamp(0.8rem,1.8vh,1.35rem)]"
  const word = compact ? "poster:mt-2 poster:text-[clamp(3rem,min(9vw,12vh),11rem)]" : "poster:mt-3 poster:text-[clamp(4rem,min(15vw,22vh),20rem)]"
  const outside = href.startsWith("http")
  const classes = `tile-in group relative isolate flex flex-col overflow-hidden p-7 sm:p-10 w-[85vw] max-w-[34rem] shrink-0 snap-start sm:w-[60vw] poster:w-auto poster:max-w-none poster:p-[clamp(1.25rem,3vh,2.5rem)] ${look.field} ${look.ink} ${focus} focus-visible:outline-current ${className}`
  const body = (
    <>
      <Image
        src={copy.image}
        alt=""
        width={1200}
        height={750}
        sizes="(min-width: 1024px) and (min-height: 640px) 60vw, 100vw"
        className={`pointer-events-none absolute -right-[42%] top-[5%] -z-10 w-[130%] max-w-none origin-top-left -rotate-[7deg] ${look.blend}`}
      />
      <div className="flex items-start justify-between gap-6 text-sm font-medium">
        <span>{label}</span>
        <span aria-hidden className="text-2xl leading-none transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
          {outside ? "↗" : "→"}
        </span>
      </div>
      <div className="mt-auto max-w-md pt-6">
        <h2 className={`text-2xl font-bold leading-tight sm:text-3xl ${title}`} style={wide}>
          {copy.title}
        </h2>
        <p className={`mt-3 text-base leading-relaxed opacity-90 ${text}`}>{copy.text}</p>
      </div>
      <span
        aria-hidden
        style={wide}
        className={`pointer-events-none mt-6 -mb-[0.2em] -ml-[0.06em] block select-none whitespace-nowrap font-black leading-[0.78] tracking-[-0.05em] text-[clamp(4.5rem,min(17vw,24vh),15rem)] ${word}`}
      >
        {look.word}
      </span>
    </>
  )
  const shared = { style: { animationDelay: `${index * 140}ms` }, className: classes, "data-tile": name, "data-event": event }
  return outside ? (
    <a href={href} {...external} {...shared}>
      {body}
    </a>
  ) : (
    <Link href={href} {...shared}>
      {body}
    </Link>
  )
}
