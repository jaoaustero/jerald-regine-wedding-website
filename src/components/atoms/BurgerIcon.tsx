/**
 * Three hand-drawn lines that turn into a cross when its parent has the "on" class.
 */
export function BurgerIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className="size-10" fill="none" stroke="#2F3A33" strokeWidth="2" strokeLinecap="round">
      <path className="b1" d="M7 12 C 14 10.5, 26 13.5, 33 12" />
      <path className="b2" d="M7 20 C 15 21.5, 25 18.5, 33 20" />
      <path className="b3" d="M7 28 C 14 26.5, 26 29.5, 33 28" />
    </svg>
  )
}
