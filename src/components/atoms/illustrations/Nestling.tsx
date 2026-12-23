/** A bow tie, below the beak. */
const BOW_TIE = 'M80 77.6 L72.6 73.6 V81.6Z M80 77.6 L87.4 73.6 V81.6Z'

/**
 * A little yellow bird that hops in its nest, dressed for the wedding: the groom in a bow tie, the
 * bride in a veil held by a flower.
 */
export function Nestling({ dressed }: { dressed: 'groom' | 'bride' }) {
	const bride = dressed === 'bride'
	return (
		<g className="nestling">
			{bride && (
				<>
					<path
						d="M80 53 C 66 53, 58 66, 57 84 C 60 88, 64 85, 67 88 H93 C 96 85, 100 88, 103 84 C 102 66, 94 53, 80 53Z"
						fill="#FFFEFB"
						strokeWidth="1.5"
					/>
					<path d="M66 62 C 62 69, 61 76, 61 83 M94 62 C 98 69, 99 76, 99 83" stroke="#55705A" strokeWidth="1" strokeOpacity=".6" />
				</>
			)}
			<path d="M80 55 C 90 55, 93 62, 92 69 C 94 76, 94 84, 92 92 H68 C 66 84, 66 76, 68 69 C 67 62, 70 55, 80 55Z" fill="#F6DE9C" />
			{bride ? (
				<use href="#bloom" x="72" y="44" width="16" height="16" style={{ color: '#F2B8C6' }} />
			) : (
				<path d="M80 55 c -3 -3 -2 -6 0 -8 M80 55 c 1 -3 4 -4 6 -4" strokeWidth="1.6" />
			)}
			<g fill="#2F3A33" stroke="none">
				<circle cx="75.4" cy="65" r="1.6" />
				<circle cx="84.6" cy="65" r="1.6" />
			</g>
			<path d="M77 68 L80 66.6 L83 68 L80 71.4Z" fill="#F7CDB0" strokeWidth="1.3" />
			{!bride && (
				<g fill="#B4536B" strokeWidth="1.3">
					<path d={BOW_TIE} />
					<circle cx="80" cy="77.6" r="1.7" />
				</g>
			)}
		</g>
	)
}
