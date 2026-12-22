/**
 * A hand-drawn pointing hand. The fingertip sits at the top, left of the middle.
 */
export function PointingHand({ className = '' }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 48 56"
			className={`overflow-visible ${className}`}
			fill="#FFFEFB"
			stroke="#2F3A33"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="M14 32 V8 C 14 2, 22 2, 22 8 V25 C 22 20, 29 20, 29 26 C 29 21, 36 22, 36 28 C 36 24, 42 25, 42 30 V40 C 42 49, 36 53, 28 53 C 20 53, 17 49, 13 43 L5 33 C 2 28, 8 25, 11 28 Z" />
			<path d="M22 25 V31 M29 26 V32 M36 28 V33" fill="none" strokeWidth="1.6" />
		</svg>
	)
}
