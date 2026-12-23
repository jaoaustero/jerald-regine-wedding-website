/**
 * A postmark: a ringed monogram with wavy cancellation lines.
 * @param monogram The letters inside the ring.
 * @param size Width class.
 */
export function Postmark({ monogram, size = 'w-[clamp(84px,24vw,132px)]' }: { monogram: string; size?: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 150 80"
			className={`pointer-events-none absolute top-2.5 right-2 rotate-[8deg] opacity-75 ${size}`}
			fill="none"
			stroke="#B4536B"
			strokeWidth="1.6"
			strokeLinecap="round"
		>
			<circle cx="40" cy="40" r="32" />
			<circle cx="40" cy="40" r="25" />
			<text
				x="40"
				y="47"
				textAnchor="middle"
				fontFamily="'Playfair Display Variable', serif"
				fontStyle="italic"
				fontSize="19"
				fill="#B4536B"
				stroke="none"
			>
				{monogram}
			</text>
			<path d="M78 26 C 88 20, 98 32, 108 26 S 128 20, 144 26 M78 40 C 88 34, 98 46, 108 40 S 128 34, 144 40 M78 54 C 88 48, 98 60, 108 54 S 128 48, 144 54" />
		</svg>
	)
}
