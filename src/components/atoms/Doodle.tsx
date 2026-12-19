import { cycle } from '../../lib/palette'

const DOODLES = [
  { place: '-top-[30px] -right-[34px]', color: '#B4536B', d: 'M30 52 C 8 36, 6 14, 22 12 C 30 11, 32 20, 30 24 C 32 14, 44 8, 50 18 C 56 30, 40 44, 30 52' },
  { place: '-bottom-2 -left-11', color: '#2F3A33', d: 'M6 40 C 20 10, 44 8, 54 26 M54 26 L42 22 M54 26 L52 13' },
  { place: '-top-7 -left-8', color: '#B4536B', d: 'M30 6 C 31 22, 36 28, 54 30 C 36 32, 31 38, 30 54 C 29 38, 24 32, 6 30 C 24 28, 29 22, 30 6' },
  { place: 'bottom-2.5 -right-10', color: '#2F3A33', d: 'M4 30 C 12 18, 18 42, 26 30 S 40 18, 48 30 S 56 36, 58 28' },
  { place: '-top-8 -right-[30px]', color: '#2F3A33', d: 'M30 6 L36 24 L54 24 L40 35 L46 54 L30 42 L14 54 L20 35 L6 24 L24 24 Z' },
]

type Props = {
  /** Picks the shape: heart, arrow, sparkle, squiggle or star. */
  index: number
  /** Draws it straight away instead of waiting for hover. */
  drawn?: boolean
}

/**
 * A pen doodle beside a photo that draws itself when the photo is hovered.
 */
export function Doodle({ index, drawn = false }: Props) {
  const doodle = cycle(DOODLES, index)
  return (
    <svg aria-hidden="true" viewBox="0 0 60 60" className={`ink pointer-events-none absolute size-14 overflow-visible ${doodle.place} ${drawn ? 'on' : ''}`}>
      <path d={doodle.d} fill="none" stroke={doodle.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
