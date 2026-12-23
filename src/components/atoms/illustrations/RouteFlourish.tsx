import type { CSSProperties } from 'react'
import { cycle, PETALS } from '../../../lib/palette'

const HEART = 'M0 9 C -10 1, -9 -8, -4 -8 C -1 -8, 0 -5, 0 -4 C 0 -5, 1 -8, 4 -8 C 9 -8, 10 1, 0 9 Z'

/** Hearts along the road: where each one is, its colour, and when the jeepney passes, in seconds. */
const HEARTS = [
	{ x: 284, y: 356, color: '#F2B8C6', at: 3.4 },
	{ x: 345, y: 398, color: '#D9C9EE', at: 4.6 },
	{ x: 425, y: 395, color: '#F2B8C6', at: 5.4 },
	{ x: 520, y: 320, color: '#F6DE9C', at: 6.2 },
	{ x: 543, y: 270, color: '#F2B8C6', at: 6.9 },
	{ x: 592, y: 206, color: '#D9C9EE', at: 7.6 },
]

/** How far each piece of confetti flies across and up from the end of the road. */
const CONFETTI = [
	[-66, -40],
	[-44, -74],
	[-14, -92],
	[20, -88],
	[50, -70],
	[70, -36],
	[-28, -52],
	[36, -46],
]

/**
 * What the drive leaves on the map: the sound of the bells, hearts along the road, and
 * confetti at the reception. Drawn on the map's 1000 x 520 canvas (see index.css).
 */
export function RouteFlourish() {
	return (
		<>
			<g fontFamily="'Caveat Variable', cursive" fontWeight="600" fontSize="30" fill="#A8475F">
				<text className="ding" x="58" y="206">
					ding
				</text>
				<text className="ding" x="254" y="206" style={{ animationDelay: '.35s' }}>
					dong
				</text>
			</g>
			{HEARTS.map(({ x, y, color, at }) => (
				<g key={x} transform={`translate(${x} ${y})`}>
					<path className="puff" d={HEART} fill={color} stroke="#55705A" strokeWidth="1.2" style={{ animationDelay: `${at}s` }} />
				</g>
			))}
			<g transform="translate(700 170)" stroke="#55705A" strokeWidth=".9">
				{CONFETTI.map(([x, y], i) => (
					<rect
						key={x}
						className="confetti"
						x="-4"
						y="-3"
						width="9"
						height="6"
						fill={cycle(PETALS, i)}
						style={{ '--x': `${x}px`, '--y': `${y}px`, animationDelay: `${i * 0.05}s` } as CSSProperties}
					/>
				))}
			</g>
		</>
	)
}
