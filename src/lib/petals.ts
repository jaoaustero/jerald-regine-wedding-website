import { PETALS } from './palette'
import { seededRandom } from './random'

/** How one drifting petal looks and moves. Times are in seconds. */
export type PetalSpec = {
	/** Where it falls, in percent of the way across the screen. */
	left: number
	/** Width and height, in px. */
	size: number
	color: string
	/** How long it takes to fall down the whole screen. */
	fall: number
	/** How long one sway from side to side takes. */
	sway: number
	/** How long it takes to turn over once. */
	turn: number
	/** How far it sways to each side, in px. */
	drift: number
	/** Its head start, so the petals are spread down the screen from the first moment. */
	lead: number
}

/**
 * Makes a set of drifting petals, spread across the screen.
 * @param count How many petals.
 * @param seed Any whole number; the same seed always gives the same set.
 * @param sizes The smallest and the largest petal, in px.
 */
export function scatterPetals(count: number, seed: number, [smallest, largest]: [number, number]): PetalSpec[] {
	const rand = seededRandom(seed)
	const between = (low: number, high: number) => Math.round((low + rand() * (high - low)) * 100) / 100
	return Array.from({ length: count }, (_, i) => {
		const fall = between(11, 19)
		return {
			left: ((i + between(0.1, 0.9)) / count) * 100,
			size: between(smallest, largest),
			color: PETALS[Math.floor(rand() * PETALS.length)],
			fall,
			sway: between(2.4, 4.6),
			turn: between(2.8, 6.8),
			drift: between(12, 36),
			lead: between(0, fall),
		}
	})
}
