const RINGS = 'M66 40 a16 16 0 1 1 -32 0 a16 16 0 1 1 32 0 M86 40 a16 16 0 1 1 -32 0 a16 16 0 1 1 32 0'

/**
 * Two rings on a little pillow, one of them glinting.
 */
export function RingPillow({ className = '' }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 120 90"
			className={`overflow-visible ${className}`}
			stroke="#2F3A33"
			strokeWidth="2"
			strokeLinejoin="round"
			strokeLinecap="round"
		>
			<path d="M14 42 C 30 48, 90 48, 106 42 C 100 56, 100 68, 108 82 C 90 76, 30 76, 12 82 C 20 68, 20 56, 14 42Z" fill="#F8E3E8" />
			<path d={RINGS} fill="none" strokeWidth="6" />
			<path d={RINGS} fill="none" stroke="#F6DE9C" strokeWidth="3" />
			<path d="M44 18 L50 24 L56 18 L53 13 H47Z" fill="#FFFEFB" strokeWidth="1.5" />
			<path
				className="ring-glint"
				d="M84 6 C 84.6 12, 87 14.4, 93 15 C 87 15.6, 84.6 18, 84 24 C 83.4 18, 81 15.6, 75 15 C 81 14.4, 83.4 12, 84 6Z"
				fill="#F6DE9C"
				strokeWidth="1"
			/>
		</svg>
	)
}
