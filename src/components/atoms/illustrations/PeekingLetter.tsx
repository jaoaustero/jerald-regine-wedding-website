const HEART = 'c -2 -3.5 -8 -2 -6 3 c 1.4 3 6 6 6 6 s 4.6 -3 6 -6 c 2 -5 -4 -6.5 -6 -3z'

/**
 * A tiny envelope that opens so its letter can peek out, then tucks it back in.
 */
export function PeekingLetter({ className = '' }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 80 80"
			className={`overflow-visible ${className}`}
			fill="#FFFEFB"
			stroke="#2F3A33"
			strokeWidth="1.8"
			strokeLinejoin="round"
			strokeLinecap="round"
		>
			<path className="peek-flap-open" d="M10 34 L40 8 L70 34Z" fill="#F7CDB0" />
			<path d="M10 34 H70 V76 H10Z" fill="#F7CDB0" />
			<g className="peek-letter">
				<path d="M18 12 L62 11.4 V52 H18Z" />
				<path className="peek-heart" d={`M40 20 ${HEART}`} fill="#B4536B" stroke="none" />
				<path d="M26 35 C 33 33.6, 46 36.4, 54 35 M29 41 C 36 40, 44 42, 51 41" fill="none" strokeWidth="1.2" />
			</g>
			<path d="M10 34 L40 50 L70 34 V76 H10Z" />
			<g className="peek-flap-shut">
				<path d="M10 34 L40 55 L70 34Z" />
				<path d={`M40 47 ${HEART}`} fill="#F2B8C6" strokeWidth="1.4" />
			</g>
		</svg>
	)
}
