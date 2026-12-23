import { Moon } from './Moon'

/** The stars: middle and size. */
const STARS = [
	[60, 210, 2.6],
	[95, 150, 2],
	[140, 96, 2.8],
	[205, 120, 2.2],
	[250, 180, 2.8],
	[300, 280, 2],
	[180, 190, 1.8],
	[40, 290, 2.2],
	[166, 56, 2],
]

/**
 * The stars, and a moon that swings down into place.
 * @param out Whether it is night.
 */
export function NightSky({ out }: { out: boolean }) {
	return (
		<>
			<g className="dusk" style={{ opacity: out ? 1 : 0 }} fill="#FCE9B8">
				{STARS.map(([x, y, r], i) => (
					<circle key={x} className="twinkle" cx={x} cy={y} r={r} style={{ animationDelay: `${-0.37 * i}s` }} />
				))}
			</g>
			<g className="orb" style={{ transform: out ? 'translate(288px, 232px) scale(.86)' : 'translate(60px, -60px)' }}>
				<Moon />
			</g>
		</>
	)
}
