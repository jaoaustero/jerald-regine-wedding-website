/** The two swags the lights hang from: where each one starts, what pulls it down, and where it ends. */
const SWAGS = [
	[
		[0, 318],
		[85, 396],
		[170, 330],
	],
	[
		[170, 330],
		[255, 396],
		[340, 318],
	],
]

/** The bulbs, spread along both swags. */
const BULBS = SWAGS.flatMap((swag) =>
	[0.12, 0.31, 0.5, 0.69, 0.88].map((t) => {
		const share = [(1 - t) ** 2, 2 * t * (1 - t), t ** 2]
		return [0, 1].map((axis) => Math.round(swag.reduce((sum, point, i) => sum + share[i] * point[axis], 0)))
	}),
)

/** Where the sparklers burn. */
const SPARKLERS = [
	[58, 462],
	[106, 482],
	[234, 482],
	[286, 460],
]

/** The sparks around a sparkler's tip. */
const SPARKS = 'M0 -20 V20 M-20 0 H20 M-13 -13 L13 13 M13 -13 L-13 13 M-7 -17 L7 17 M17 -7 L-17 7'

type Props = {
	/** Whether the string lights are up. */
	strung: boolean
	/** Whether guests are holding sparklers. */
	sparklers: boolean
}

/**
 * String lights in front of the church, and sparklers for the send-off.
 */
export function PartyLights({ strung, sparklers }: Props) {
	return (
		<>
			<g className="dusk" style={{ opacity: strung ? 1 : 0 }}>
				<path d="M0 318 Q 85 396 170 330 Q 255 396 340 318" fill="none" stroke="#2F3A33" strokeWidth="1.4" />
				{BULBS.map(([x, y]) => (
					<g key={x} transform={`translate(${x} ${y + 6})`} fill="#F6DE9C">
						<circle r="11" opacity=".35" />
						<circle r="5" stroke="#2F3A33" strokeWidth="1.1" />
					</g>
				))}
			</g>
			<g className="dusk" style={{ opacity: sparklers ? 1 : 0 }} fill="none" stroke="#FCE9B8" strokeWidth="2" strokeLinecap="round">
				{SPARKLERS.map(([x, y], i) => (
					<g key={x} transform={`translate(${x} ${y})`}>
						<path d="M0 8 V52" stroke="#2F3A33" />
						<path className="sparkler" d={SPARKS} style={{ animationDelay: `${-0.13 * i}s` }} />
					</g>
				))}
			</g>
		</>
	)
}
