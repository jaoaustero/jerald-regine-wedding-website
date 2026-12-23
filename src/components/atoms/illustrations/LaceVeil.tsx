/** Where the lace flowers along the hem are. */
const LACE = [
	[26, 122],
	[50, 126],
	[74, 128],
	[98, 128],
	[122, 126],
	[148, 122],
]
const LACE_FLOWER = 'q 4 -5 4 0 q 5 0 1 4 q 2 5 -3 3 q -3 4 -5 0 q -5 0 -2 -4 q -2 -5 5 -3'
const HEM = 'q -7 10 -15 2 q -7 10 -15 2 q -8 10 -16 2 q -7 9 -15 1 q -7 9 -15 1 q -8 9 -16 0 q -7 9 -15 -1 q -8 9 -16 -2 q -8 8 -15 -2 q -8 8 -14 -3'

/**
 * A lace veil held up by two flowers, swaying, for the sponsors who clothe the couple as one.
 */
export function LaceVeil({ className = '' }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 180 160"
			className={`overflow-visible ${className}`}
			stroke="#2F3A33"
			strokeWidth="2"
			strokeLinejoin="round"
			strokeLinecap="round"
		>
			<g className="lace-veil">
				<path d={`M28 34 C 60 56, 120 56, 152 34 C 150 74, 158 106, 166 134 ${HEM} C 22 106, 30 74, 28 34Z`} fill="#FFFEFB" fillOpacity=".86" />
				<path
					d="M50 48 C 46 80, 40 106, 36 130 M76 52 C 74 84, 68 110, 66 134 M104 52 C 106 84, 110 110, 112 134 M130 48 C 134 80, 140 106, 146 130"
					fill="none"
					stroke="#55705A"
					strokeWidth="1.1"
					strokeOpacity=".65"
				/>
				<path d={LACE.map(([x, y]) => `M${x} ${y - 4} ${LACE_FLOWER}`).join(' ')} fill="none" stroke="#B4536B" strokeWidth="1.2" />
			</g>
			<use href="#bloom" x="13" y="18" width="30" height="30" style={{ color: '#F2B8C6' }} />
			<use href="#bloom" x="137" y="18" width="30" height="30" style={{ color: '#D9C9EE' }} />
		</svg>
	)
}
