import { cycle, POSY } from '../../../lib/palette'

/** Where the flowers go, from the middle out: x, y and size. With more flowers than places, some share. */
const PLACES = [
	[120, 110, 54],
	[99, 72, 50],
	[143, 74, 50],
	[72, 106, 46],
	[168, 106, 46],
	[120, 32, 46],
	[192, 74, 42],
	[48, 74, 42],
	[160, 44, 44],
	[80, 44, 44],
	[34, 108, 38],
	[206, 108, 38],
]
/** Leaves around the edge: x, y and angle. */
const LEAVES = [
	[58, 54, -148],
	[36, 82, 178],
	[54, 116, 150],
	[100, 20, -112],
	[142, 20, -66],
	[184, 54, -32],
	[204, 82, 2],
	[186, 116, 30],
	[84, 128, 122],
	[156, 128, 58],
]
/** The leaves' stems, which bend in towards the bow. */
const LEAF_STEMS = LEAVES.map(([x, y]) => `M${x} ${y} Q ${(x + 240) / 3} ${(y + 260) / 3} 120 156`).join(' ')
/** The flowers' stems, which come together under the bow. */
const STEMS =
	'M94 116 C 104 136, 112 148, 118 160 C 114 184, 106 202, 98 216 M108 124 C 114 140, 117 150, 119 160 C 117 186, 113 206, 110 221 M120 126 V222 M132 124 C 126 140, 123 150, 121 160 C 123 186, 127 206, 131 221 M146 116 C 136 136, 128 148, 122 160 C 126 184, 134 202, 143 215'

/**
 * The leaves and the stems.
 */
function Greens() {
	return (
		<g stroke="#55705A" strokeWidth="2.2">
			<path d={LEAF_STEMS} fill="none" strokeWidth="1.6" />
			<path d={STEMS} fill="none" />
			{LEAVES.map(([x, y, angle]) => (
				<path
					key={angle}
					d="M-8 0 C 4 -13, 20 -13, 33 0 C 20 13, 4 13, -8 0Z M-8 0 H24"
					transform={`translate(${x} ${y}) rotate(${angle})`}
					fill="#CFE0CC"
					strokeWidth="1.5"
				/>
			))}
		</g>
	)
}

/**
 * The bow that ties the stems together, its tails stirring.
 */
function Bow() {
	return (
		<g fill="#F2B8C6" strokeWidth="1.7">
			<path className="ribbon" d="M117 164 C 108 182, 96 190, 97 212 L104 205 L112 211 C 111 196, 119 184, 122 166Z" />
			<path
				className="ribbon"
				style={{ animationDelay: '-1.4s' }}
				d="M123 164 C 130 180, 143 188, 145 207 L137 202 L130 210 C 130 194, 122 184, 118 166Z"
			/>
			<path d="M120 160 C 100 140, 78 146, 80 159 C 82 173, 104 172, 120 160Z M120 160 C 140 140, 162 146, 160 159 C 158 173, 136 172, 120 160Z" />
			<path d="M98 157 L112 159 M142 157 L128 159" fill="none" strokeWidth="1.2" />
			<path d="M112 153 C 117 150, 123 150, 128 153 L127 168 C 123 170, 117 170, 113 168Z" />
		</g>
	)
}

type Props = {
	/** How many bridesmaids there are; each has a flower. */
	count: number
	/** Whose flower stands out, counting from 0; -1 while it is no one's turn. */
	picked: number
	className?: string
}

/**
 * A bouquet with one flower for every bridesmaid. The flower of the one whose turn it is stands out.
 */
export function BridalBouquet({ count, picked, className = '' }: Props) {
	// The lower flowers go last, so they lie over the ones behind them.
	const flowers = PLACES.slice(0, count)
		.map(([x, y, size], i) => ({ x, y, size, i }))
		.sort((a, b) => a.y - b.y)
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 240 226"
			className={`overflow-visible ${className}`}
			stroke="#2F3A33"
			strokeWidth="2"
			strokeLinejoin="round"
			strokeLinecap="round"
		>
			<Greens />
			{flowers.map(({ x, y, size, i }) => (
				<g key={i} className={`posy ${picked >= 0 && picked % PLACES.length === i ? 'on' : ''}`}>
					<use
						href="#bloom"
						x={x - size / 2}
						y={y - size / 2}
						width={size}
						height={size}
						className="posy-flower"
						style={{ color: cycle(POSY, i), animationDelay: `${(0.3 + i * 0.12).toFixed(2)}s` }}
					/>
				</g>
			))}
			<Bow />
		</svg>
	)
}
