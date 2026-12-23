import type { Light } from '../../../lib/daylight'

/** The colours of each sky, from the top down, with where each one sits. */
const SKIES = {
	day: { 0: '#BFDDEC', 1: '#F6F3E8' },
	gold: { 0: '#E9E4D0', 1: '#F9D9A0' },
	sunset: { 0: '#C9B3DC', 0.55: '#F2B8C6', 1: '#F8C79B' },
	night: { 0: '#2D3A5A', 1: '#80739F' },
}

/** The clouds, and how far into its drift each one starts, in seconds. */
const CLOUDS = [
	{ d: 'M40 262 c -14 0 -16 -18 -2 -19 c 0 -16 22 -18 26 -5 c 12 -6 22 6 16 15 c 8 2 6 9 -2 9 z', delay: 0 },
	{ d: 'M232 214 c -12 0 -14 -15 -2 -16 c 0 -14 19 -16 23 -4 c 10 -5 19 5 14 13 c 7 2 5 7 -2 7 z', delay: -7 },
]

/**
 * The sky from noon until night, with the sun and the clouds. Each sky fades in over the one
 * by day. On the window's 340 x 560 canvas.
 */
export function WindowSky({ sky, sun, shade }: Light) {
	const cloudy = sky === 'day' || sky === 'gold'
	return (
		<>
			{Object.entries(SKIES).map(([name, colors]) => (
				<g key={name} className="dusk" style={{ opacity: name === 'day' || name === sky ? 1 : 0 }}>
					<linearGradient id={`sky-${name}`} x1="0" y1="0" x2="0" y2="1">
						{Object.entries(colors).map(([offset, color]) => (
							<stop key={offset} offset={offset} stopColor={color} />
						))}
					</linearGradient>
					<rect width="340" height="560" fill={`url(#sky-${name})`} />
				</g>
			))}
			<g className="orb" style={{ transform: `translate(${sun[0]}px, ${sun[1]}px)` }} fill="#F6DE9C">
				<circle r="46" opacity=".45" />
				<circle r="29" stroke="#2F3A33" strokeWidth="1.6" />
			</g>
			<g className="dusk" style={{ opacity: cloudy ? 1 : 0 }} fill="#FFFEFB" stroke="#55705A" strokeWidth="1.3" strokeLinejoin="round">
				{CLOUDS.map(({ d, delay }) => (
					<path key={delay} className="cloud" d={d} style={{ animationDelay: `${delay}s` }} />
				))}
			</g>
			<rect className="dusk" width="340" height="560" fill="#2D3A5A" style={{ opacity: shade }} />
		</>
	)
}
