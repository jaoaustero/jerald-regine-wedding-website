import { tearPath } from '../../lib/tear'

type Props = {
  /** Paper colour; should match the sheet it belongs to. */
  color: string
  /** Any whole number; each seed gives a different tear. */
  seed: number
  /** "top" sits above the sheet, "bottom" hangs below it. */
  side?: 'top' | 'bottom'
}

/**
 * The ragged edge of a torn sheet of paper.
 */
export function TornEdge({ color, seed, side = 'top' }: Props) {
  const place =
    side === 'top'
      ? 'bottom-[calc(100%-1px)] drop-shadow-[0_-5px_5px_rgba(47,58,51,.12)]'
      : 'top-[calc(100%-1px)] -scale-y-100'
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 20"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute left-0 h-[18px] w-full ${place}`}
      style={{ color }}
    >
      <path fill="currentColor" d={tearPath(seed)} />
    </svg>
  )
}
