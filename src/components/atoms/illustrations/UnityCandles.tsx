type TaperProps = {
	/** Where the candle's middle is. */
	x: number
	color: string
	/** Which way it leans to share its flame: 1 for right, -1 for left. */
	lean: 1 | -1
}

/**
 * A thin candle that leans over to light the big one between them.
 */
function Taper({ x, color, lean }: TaperProps) {
	return (
		<g className={lean > 0 ? 'taper' : 'taper taper-left'}>
			<path d={`M${x - 5} 72 h10 v70 h-10Z`} fill={color} />
			<path d={`M${x} 72 v-6`} fill="none" />
			<path className="flame" style={{ animationDelay: lean > 0 ? '0s' : '-.5s' }} d={`M${x} 66 c -8 -7 -3 -16 0 -24 c 3 8 8 17 0 24Z`} fill="#F6DE9C" />
		</g>
	)
}

/**
 * Two candles that light one together, for the sponsors who light the couple's path.
 */
export function UnityCandles({ className = '' }: { className?: string }) {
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
			<circle className="candle-lit candle-glow" cx="90" cy="44" r="36" fill="#F6DE9C" fillOpacity=".45" stroke="none" />
			<path d="M76 66 H104 V142 H76Z" fill="#FFFEFB" />
			<path d="M76 74 c 5 0 4 14 8 14 s 3 -10 7 -10 s 3 8 7 8 s 3 -12 6 -12" fill="none" strokeWidth="1.4" />
			<path d="M90 66 V58" fill="none" />
			<path className="candle-lit" d="M90 58 C 80 50, 86 40, 90 30 C 94 40, 100 50, 90 58Z" fill="#F7CDB0" />
			<use href="#bloom" x="79" y="104" width="22" height="22" style={{ color: '#D9C9EE' }} />
			<Taper x={41} color="#F2B8C6" lean={1} />
			<Taper x={139} color="#BFD8BC" lean={-1} />
			<path d="M26 142 H56 M66 142 H114 M124 142 H154" fill="none" />
		</svg>
	)
}
