import { TAPE_COLORS } from '../../lib/palette'
import { Picture } from '../atoms/Picture'
import { Tape } from '../atoms/Tape'

type Props = {
  name: string
  /** Path to the venue photo; empty shows a placeholder. */
  photo: string
  /** Where the card sits relative to its pin. */
  className: string
}

/**
 * The taped photo card that appears when a place on the map is hovered.
 */
export function MapPopover({ name, photo, className }: Props) {
  return (
    <span className={`pop absolute block w-[210px] bg-card px-2.5 pt-2.5 pb-2 text-ink shadow-[0_18px_30px_-16px_rgba(47,58,51,.55)] ${className}`}>
      <Tape width={88} color={TAPE_COLORS[0]} />
      <Picture src={photo} alt={`${name} photo`} tint="#EDF3EA" className="aspect-[4/3]" />
      <span className="block pt-1.5 font-hand text-[22px] leading-[1.15]">{name}</span>
      <span className="block text-xs text-sage">Click to open in Google Maps</span>
    </span>
  )
}
