const OVALS = [
  'M14 24 C 10 8, 44 3, 72 5 C 100 7, 117 14, 112 27 C 107 41, 62 44, 32 40 C 10 37, 3 27, 13 16 C 21 8, 46 5, 66 7',
  'M16 22 C 14 9, 46 4, 70 4 C 98 5, 116 13, 113 25 C 109 40, 64 43, 34 41 C 12 39, 4 29, 11 18 C 19 9, 44 6, 64 6',
]

/**
 * A pen circle that draws itself around its parent, like circling a word by hand.
 * @param variant Which of the two hand-drawn ovals to use.
 */
export function CircleInk({ variant = 0 }: { variant?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 46" preserveAspectRatio="none" className="ink pointer-events-none absolute inset-0 size-full overflow-visible">
      <path d={OVALS[variant % OVALS.length]} fill="none" stroke="#B4536B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}
