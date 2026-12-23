/** Where a spark ends up, measured from the middle of the burst. Most are about 1 unit away. */
type Tip = readonly [x: number, y: number]

/** The tips of a round firework. */
const ROUND: Tip[] = Array.from({ length: 12 }, (_, i) => [Math.cos((i * Math.PI) / 6), Math.sin((i * Math.PI) / 6)])

/** The outline of a heart, as many points close together. */
const OUTLINE: Tip[] = Array.from({ length: 361 }, (_, i) => {
	const t = (i * Math.PI) / 180
	return [Math.sin(t) ** 3, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16]
})

/**
 * Picks points along an outline that are all equally far apart.
 * @param count How many. The first one is where the outline starts.
 */
function evenly(outline: Tip[], count: number): Tip[] {
	let walked = 0
	const distances = outline.map(([x, y], i) => (walked += i ? Math.hypot(x - outline[i - 1][0], y - outline[i - 1][1]) : 0))
	return Array.from({ length: count }, (_, i) => outline[distances.findIndex((distance) => distance >= (walked * i) / count)])
}

/** The tips of a firework that bursts into a heart. */
const HEART = evenly(OUTLINE, 20)

/**
 * Works out the paths of a firework around 0,0.
 * @param size How far its sparks fly.
 * @param heart Whether it bursts into a heart instead of a circle.
 * @returns The trails of the sparks, and a dot at the end of each (draw both with round line caps).
 */
export function burst(size: number, heart = false) {
	const tips = heart ? HEART : ROUND
	/** Writes the point that is some way from the middle to a tip. */
	const along = ([x, y]: Tip, share: number) => `${(x * size * share).toFixed(1)} ${(y * size * share).toFixed(1)}`
	return {
		trails: tips.map((tip) => `M${along(tip, heart ? 0.62 : 0.4)} L${along(tip, 0.84)}`).join(' '),
		sparks: tips.map((tip) => `M${along(tip, 1)} h.01`).join(' '),
	}
}
