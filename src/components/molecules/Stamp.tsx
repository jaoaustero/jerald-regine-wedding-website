import { Eyebrow } from '../atoms/Eyebrow'
import { Postmark } from '../atoms/illustrations/Postmark'
import type { Place } from './MapSpot'

type Props = {
  place: Place
  /** "A" or "B", matching the map. */
  letter: string
  /** Tilt in degrees. */
  rotate: number
  monogram: string
  /** Text of the Google Maps link. */
  linkText: string
}

/**
 * A postage-stamp card with a venue's name, address and time.
 */
export function Stamp({ place, letter, rotate, monogram, linkText }: Props) {
  return (
    <article className="rise relative border-[9px] border-dotted border-[#EDF3EA] bg-card p-1.5 drop-shadow-[0_12px_12px_rgba(47,58,51,.16)]" style={{ rotate: `${rotate}deg` }}>
      <div className="relative flex min-h-[210px] flex-col items-start gap-1.5 border-[1.3px] border-ink px-6 pt-[26px] pb-5 text-left">
        <Postmark monogram={monogram} />
        <Eyebrow>
          {letter} · {place.label}
        </Eyebrow>
        <h3 className="relative m-0 max-w-[16em] pr-5 font-serif text-[26px] leading-[1.2] font-normal">{place.name}</h3>
        <address className="relative not-italic">{place.address}</address>
        <p className="m-0 font-hand text-[26px] leading-[1.2]">{place.time}</p>
        <a href={place.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-auto pt-2.5 pb-0.5 text-[13px] font-medium tracking-[.14em] uppercase">
          {linkText}
        </a>
      </div>
    </article>
  )
}
