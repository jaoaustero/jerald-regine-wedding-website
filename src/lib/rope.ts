/**
 * Draws a sagging rope as an SVG path. In its middle, at 0, it hangs 1 lower than at its ends, at -1
 * and 1. Past its ends it goes on climbing.
 * @param from Where to start drawing.
 * @param to Where to stop.
 */
export function rope(from: number, to: number): string {
	/** How far down the rope is at a place along it. */
	const low = (x: number) => 1 - x * x
	return `M${from} ${low(from)} Q ${(from + to) / 2} ${1 - from * to} ${to} ${low(to)}`
}

/** How far something swings after a push, in degrees, and how far into its swing that is. */
const SWING = [
	[0, 0],
	[8, 0.12],
	[-5, 0.32],
	[3, 0.52],
	[-1.4, 0.72],
	[0, 1],
]

/**
 * Makes something on the rope swing, on top of any swinging it does already.
 * @param way Which way it is pushed: 1 for left, -1 for right.
 */
export function push(hanging: HTMLElement, way: 1 | -1) {
	const frames = SWING.map(([angle, offset]) => ({ transform: `rotate(${angle * way}deg)`, offset, easing: 'ease-out' }))
	hanging.animate(frames, { duration: 2000, composite: 'add' })
}
