import { cycle } from '../../../lib/palette'

/** A signature on the line for each of two sponsors who sign side by side, with the colours they sign in. */
const SIGNERS = [
	{
		signature:
			'M24 90 C 30 70, 40 66, 37 78 C 35 88, 28 92, 31 85 C 35 77, 42 78, 42 84 C 43 89, 47 86, 49 80 C 49 88, 54 88, 56 80 C 58 70, 65 66, 63 77 C 62 86, 67 86, 71 80 C 74 76, 76 84, 82 78',
		ink: '#A8475F',
		feather: '#BFD8BC',
		pot: '#D9C9EE',
		seal: '#F2B8C6',
	},
	{
		signature:
			'M25 80 C 26 70, 38 68, 35 78 C 33 86, 27 90, 28 84 C 30 78, 42 76, 44 82 C 45 87, 50 85, 51 79 C 52 86, 56 87, 59 80 C 61 74, 64 82, 62 86 C 60 94, 54 92, 60 86 C 67 79, 74 77, 83 74',
		ink: '#4F6753',
		feather: '#F2B8C6',
		pot: '#F7CDB0',
		seal: '#D9C9EE',
	},
]

/**
 * A quill whose tip is at the origin.
 */
function Quill({ color }: { color: string }) {
	return (
		<>
			<path d="M10 -16 C 2 -34, 12 -58, 44 -72 C 50 -50, 42 -26, 14 -14 L20 -27Z" fill={color} />
			<path d="M0 0 C 8 -18, 22 -44, 44 -72" strokeWidth="1.8" />
			<path
				d="M14 -25 L9.6 -33 M20 -35 L14.4 -45 M27 -46 L21.6 -55 M22 -29 L33 -31 M29 -40 L41 -44 M35 -52 L45 -57"
				strokeWidth="1.1"
				strokeOpacity=".7"
			/>
			<path d="M0 0 L2.4 -8.4 L6.4 -6.6Z" fill="#F6DE9C" strokeWidth="1.3" />
		</>
	)
}

/**
 * An ink pot, half full, for the quill to rest in.
 */
function InkPot({ color }: { color: string }) {
	return (
		<>
			<path d="M112 95 C 104 99, 104 113, 111 115 H138 C 145 113, 145 99, 137 95Z" fill={color} />
			<path
				d="M109.4 104 C 118 101, 130 108, 140.4 104 C 141 109, 140 113, 138 114 H111 C 108.6 113, 108.4 108, 109.4 104Z"
				fill="#2F3A33"
				fillOpacity=".55"
				stroke="none"
			/>
			<path d="M112 89 H137 V95 H112Z" fill="#FFFEFB" />
		</>
	)
}

type Props = {
	/** Its place in the row. Two sponsors side by side sign in turn, each with a signature of their own. */
	turn: number
	className?: string
}

/**
 * The marriage contract being signed with a quill, for the principal sponsors who witness it.
 */
export function MarriageContract({ turn, className = '' }: Props) {
	const { signature, ink, feather, pot, seal } = cycle(SIGNERS, turn)
	const animationDelay = turn % 2 ? '-4.5s' : '0s'
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 160 120"
			className={`overflow-visible ${className}`}
			fill="none"
			stroke="#2F3A33"
			strokeWidth="2"
			strokeLinejoin="round"
			strokeLinecap="round"
		>
			<path d="M4 30 L98 21 C 102 47, 104 73, 107 101 L12 110 C 9 84, 7 56, 4 30Z" fill="#FFFEFB" />
			<use href="#bloom" x="42" y="25" width="17" height="17" style={{ color: seal }} />
			<path d="M24 51 L82 45.5 M19 60 L88 53.5 M20 68 L66 63.6 M21 97 L91 90.4" strokeWidth="1.3" strokeOpacity=".5" />
			<path className="signature" pathLength="1" d={signature} stroke={ink} strokeWidth="2.3" style={{ animationDelay }} />
			<g className="quill" style={{ offsetPath: `path('${signature}')`, animationDelay }}>
				<Quill color={feather} />
			</g>
			<InkPot color={pot} />
		</svg>
	)
}
