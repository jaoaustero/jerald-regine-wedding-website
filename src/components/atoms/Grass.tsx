import { seededRandom } from '../../lib/random'

/** How wide the grass is drawn, in px. Narrower screens show the middle of it. */
const WIDTH = 2560

const GROUND = 'M0 30 C 160 8, 320 36, 480 22 S 800 10, 960 26 S 1180 12, 1280 24 S 1600 36, 1760 22 S 2080 10, 2240 26 S 2460 14, 2560 24 V84 H0 Z'

const random = seededRandom(5)

/** Three blades to a tuft, one tuft every 29px or so. */
const TUFTS = Array.from({ length: Math.floor(WIDTH / 29) }, (_, i) => {
	const at = `M${Math.round(14 + i * 29 + random() * 14)} ${Math.round(26 + random() * 26)}`
	const high = Math.round(9 + random() * 11)
	return `${at} q -2 ${-high / 2} -6 ${-high} ${at} q 1 ${-high / 2} 2 ${-high - 3} ${at} q 3 ${-high / 2} 7 ${1 - high}`
}).join(' ')

/** Wild flowers, so the grass is never bare: where each one stands, how high, and its size. Every third one is tall. */
const WILD = Array.from({ length: 46 }, (_, i) => ({
	x: Math.round(20 + i * 55 + random() * 34),
	y: Math.round(30 + random() * 22),
	high: Math.round((i % 3 ? 10 : 34) + random() * 20),
	size: Math.round((i % 3 ? 11 : 17) + random() * 6),
	color: random() < 0.72 ? '#FFFEFB' : '#F6DE9C',
}))

/**
 * A strip of grass along the bottom of its parent, with wild flowers.
 */
export function Grass() {
	return (
		<svg
			aria-hidden="true"
			viewBox={`0 0 ${WIDTH} 84`}
			fill="none"
			stroke="#55705A"
			strokeLinecap="round"
			strokeLinejoin="round"
			className="absolute bottom-0 left-1/2 w-[max(100%,2560px)] max-w-none -translate-x-1/2 overflow-visible"
		>
			<path d={GROUND} fill="#CFE0CC" strokeWidth="1.6" />
			<path d={TUFTS} strokeWidth="1.4" />
			{WILD.map(({ x, y, high, size, color }) => (
				<g key={x} transform={`translate(${x} ${y})`}>
					<path d={`M0 0 Q -2 ${-high / 2} 0 ${-high}`} strokeWidth="1.3" />
					<use href="#bloom" x={-size / 2} y={-high - size / 2} width={size} height={size} style={{ color }} />
				</g>
			))}
		</svg>
	)
}
