import type { CSSProperties } from 'react'
import { TAPE_COLORS } from '../../lib/palette'

type Props = {
  /** Width in pixels; the height follows. */
  width?: number
  /** Width as a share of the parent (0 to 1) instead of pixels, so the tape scales with it. */
  fluid?: number
  color?: string
  /** Tilt in degrees. */
  rotate?: number
  /** Overrides for placement, such as `left`. */
  style?: CSSProperties
}

/**
 * A strip of washi tape with torn ends, centred on the top edge of its parent.
 */
export function Tape({ width = 124, fluid, color = TAPE_COLORS[0], rotate = -3, style }: Props) {
  const height = Math.round(width * 0.283)
  const size = fluid
    ? { top: 0, left: `${((1 - fluid) / 2) * 100}%`, width: `${fluid * 100}%`, aspectRatio: '120 / 34', transform: `translateY(-54%) rotate(${rotate}deg)` }
    : { top: -Math.round(height * 0.54), left: '50%', marginLeft: -width / 2, width, height, transform: `rotate(${rotate}deg)` }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 34"
      className="pointer-events-none absolute overflow-visible"
      style={{ ...size, color, ...style }}
    >
      <use href="#tape" />
    </svg>
  )
}
