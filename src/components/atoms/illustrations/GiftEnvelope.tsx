/**
 * A small envelope sealed with a heart.
 */
export function GiftEnvelope({ className = '' }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 120 90"
			className={className}
			fill="#FFFEFB"
			stroke="#2F3A33"
			strokeWidth="2"
			strokeLinejoin="round"
			strokeLinecap="round"
		>
			<path d="M10 22 H110 V80 H10Z" />
			<path d="M10 22 L60 58 L110 22" fill="none" />
			<path d="M60 50 c -6 -8 -17 -2 -12 8 c 3 6 12 11 12 11 s 9 -5 12 -11 c 5 -10 -6 -16 -12 -8z" fill="#F2B8C6" />
		</svg>
	)
}
