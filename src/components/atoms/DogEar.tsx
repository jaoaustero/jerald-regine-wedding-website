/**
 * The bottom right corner of a photo, folded over to show that there is something on the back.
 * The photo's own corner is cut away under it (see ".turning-front" in index.css).
 */
export function DogEar() {
	return (
		<svg aria-hidden="true" viewBox="0 0 48 48" className="dog-ear pointer-events-none absolute right-0 bottom-0 overflow-visible">
			<path d="M48 0 C 34 4, 14 10, 9 14 C 8 24, 4 38, 0 48 Z" fill="#F4EFE4" stroke="#2F3A33" strokeWidth="1.2" strokeLinejoin="round" />
		</svg>
	)
}
