/**
 * A flower with a bit of stem and two leaves, as pinned to a jacket.
 */
export function Boutonniere({ color, className = '' }: { color: string; className?: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 30 34"
			className={`overflow-visible ${className}`}
			stroke="#55705A"
			strokeWidth="1.2"
			strokeLinejoin="round"
			strokeLinecap="round"
		>
			<path d="M15 16 C 15 23, 14 28, 11 33" fill="none" strokeWidth="1.5" />
			<path d="M14.6 25 c -8 0 -11 -4 -12 -9 c 7 0 11 4 12 9z M14.4 26 c 7 1 11 -2 13 -7 c -7 -1 -11 2 -13 7z" fill="#CFE0CC" />
			<use href="#bloom" x="4" y="0" width="22" height="22" style={{ color }} />
		</svg>
	)
}
