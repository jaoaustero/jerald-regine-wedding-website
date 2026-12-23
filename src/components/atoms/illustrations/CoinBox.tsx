/** Each coin's middle, and how long after the first it hops, in seconds. */
const COINS = [
	[42, 42, 0],
	[54, 38, 0.35],
	[66, 41, 0.15],
	[78, 38, 0.5],
	[48, 46, 0.6],
	[72, 46, 0.8],
	[60, 47, 1],
]

/**
 * The thirteen coins of the arrhae, hopping in their little box.
 */
export function CoinBox({ className = '' }: { className?: string }) {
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
			<path d="M26 44 L36 16 H92 L94 44Z" fill="#E4DAF2" />
			<g fill="#F6DE9C" strokeWidth="1.6">
				{COINS.map(([x, y, delay]) => (
					<g key={delay} className="coin" style={{ animationDelay: `${delay}s` }}>
						<circle cx={x} cy={y} r="8.5" />
						<path d={`M${x} ${y - 4} v8 M${x - 3} ${y} h6`} strokeWidth="1.1" />
					</g>
				))}
			</g>
			<path d="M26 46 H94 V80 H26Z" fill="#D9C9EE" />
			<path d="M26 56 H94" strokeWidth="1.3" />
			<path
				d="M60 73.4 c -7.2 -5.6 -6.4 -12 -2.8 -12 c 2 0 2.8 2 2.8 2.8 c 0 -.8 .8 -2.8 2.8 -2.8 c 3.6 0 4.4 6.4 -2.8 12Z"
				fill="#B4536B"
				strokeWidth="1.3"
			/>
		</svg>
	)
}
