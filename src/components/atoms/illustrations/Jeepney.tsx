import { cycle } from '../../../lib/palette'

/** Tin cans on strings: where each one drags, its colour, and a head start so they don't bounce in step, in seconds. */
const CANS = [
	{ x: -79, y: 3, color: '#D9E8F0', delay: 0 },
	{ x: -96, y: 1, color: '#F6DE9C', delay: -0.14 },
	{ x: -112, y: 5, color: '#F7CDB0', delay: -0.25 },
]
/** Flowers on the hood and the roof: middle and size. */
const FLOWERS = [
	[18, -44, 13],
	[8, -46, 10],
	[27, -8, 13],
	[36, -9, 10],
	[-52, -45, 12],
]
const FLOWER_COLORS = ['#F2B8C6', '#F6DE9C', '#D9C9EE', '#FFFEFB', '#D9C9EE']

/**
 * The tin cans bouncing along behind.
 */
function TinCans() {
	return (
		<>
			<path d="M-50 2 C -60 8, -66 10, -72 8 M-50 2 C -66 2, -80 10, -88 6 M-50 4 C -66 14, -88 14, -103 10" fill="none" strokeWidth="1.2" />
			{CANS.map(({ x, y, color, delay }) => (
				<rect
					key={x}
					className="can"
					x={x}
					y={y}
					width="9"
					height="11"
					rx="1.5"
					fill={color}
					strokeWidth="1.4"
					style={{ animationDelay: `${delay}s` }}
				/>
			))}
		</>
	)
}

/**
 * The bride, in her veil, and the groom, sitting inside.
 */
function Newlyweds() {
	return (
		<g strokeWidth="1.4">
			<path d="M-22 -20 C -23 -36, -8 -36, -8 -20Z" fill="#FFFEFB" />
			<circle cx="-14.5" cy="-26" r="4.6" fill="#FBE3D2" />
			<path d="M-19 -27 C -19 -34, -10 -34, -10 -27 C -13 -30, -16 -30, -19 -27Z" fill="#2F3A33" />
			<circle cx="4" cy="-26" r="4.6" fill="#FBE3D2" />
			<path d="M-1 -27 C -1 -34, 9 -34, 9 -27 C 6 -29.5, 2 -29.5, -1 -27Z" fill="#2F3A33" />
		</g>
	)
}

/**
 * The body, the roof with its fringe, the sign and the flowers.
 * @param sign The words on its side.
 */
function Bodywork({ sign }: { sign: string }) {
	return (
		<>
			<path d="M-52 8 V-20 H15 L22 -6 H46 C 52 -6, 53 0, 53 8 Z" fill="#F2B8C6" />
			<path d="M-55 -36 H22 C 26 -36, 26 -42, 22 -42 H-52 C -57 -42, -57 -36, -55 -36Z" fill="#FFFEFB" />
			<path d={`M-50 -36 ${'q4 7 8 0 '.repeat(9)}`} fill="#BFD8BC" strokeWidth="1.2" />
			<rect x="-46" y="-15" width="56" height="17" rx="2" fill="#FFFEFB" strokeWidth="1.4" />
			<text x="-18" y="-3" textAnchor="middle" fontFamily="'Caveat Variable', cursive" fontSize="12.5" fontWeight="700" fill="#A8475F" stroke="none">
				{sign}
			</text>
			<path d="M44 -8 V-20 M44 -20 l10 4 l-10 4" fill="#F6DE9C" strokeWidth="1.4" />
			<circle cx="51" cy="1" r="3" fill="#F6DE9C" strokeWidth="1.4" />
			{FLOWERS.map(([x, y, size], i) => (
				<use key={x} href="#bloom" x={x - size / 2} y={y - size / 2} width={size} height={size} style={{ color: cycle(FLOWER_COLORS, i) }} />
			))}
		</>
	)
}

/**
 * A wheel that turns.
 * @param x The middle of the wheel.
 */
function Wheel({ x }: { x: number }) {
	return (
		<g className="wheel">
			<circle cx={x} cy="10" r="9.5" fill="#2F3A33" />
			<path d={`M${x} 4 V16 M${x - 6} 10 h12`} stroke="#FFFEFB" strokeWidth="1.6" />
		</g>
	)
}

/**
 * A jeepney dressed up for the wedding, driving right with the newlyweds inside and tin cans
 * behind. Its middle is at 0,0; it moves with the "jeepney" animations in index.css.
 */
export function Jeepney({ sign }: { sign: string }) {
	return (
		<g className="jog" stroke="#2F3A33" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
			<TinCans />
			<path d="M-46 -20 V-36 M-25 -20 V-36 M-4 -20 V-36 M14 -20 L19 -36" fill="none" />
			<Newlyweds />
			<Bodywork sign={sign} />
			<Wheel x={-34} />
			<Wheel x={34} />
		</g>
	)
}
