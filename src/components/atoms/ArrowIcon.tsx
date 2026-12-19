/**
 * A hand-drawn arrow pointing left, or right when flipped.
 */
export function ArrowIcon({ flip = false }: { flip?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={`size-[26px] ${flip ? '-scale-x-100' : ''}`}>
      <path d="M32 20 C 24 19, 16 21, 8 20 M8 20 L16 12 M8 20 L17 27" fill="none" stroke="#2F3A33" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
