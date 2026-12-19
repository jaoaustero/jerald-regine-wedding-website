const LINES = [
  'M2 4 C 40 1.5, 78 6.5, 120 4 S 200 1.8, 242 4.6 S 286 3, 298 4.2',
  'M2 4.3 C 42 6, 80 2.2, 122 4 S 202 6, 244 3.8 S 288 4.8, 298 4',
  'M2 4.4 C 44 6, 82 2, 124 4 S 204 6.2, 246 3.6 S 288 4.6, 298 3.8',
]

type Props = {
  /** Width classes. */
  className?: string
  /** Which of the three hand-drawn shapes to use. */
  variant?: number
  /** Stroke width in pixels. */
  weight?: number
}

/**
 * A horizontal line that looks drawn by hand.
 */
export function WobblyLine({ className = '', variant = 0, weight = 1.4 }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 8" preserveAspectRatio="none" className={`block h-2 ${className}`}>
      <path d={LINES[variant % LINES.length]} fill="none" stroke="#2F3A33" strokeWidth={weight} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
