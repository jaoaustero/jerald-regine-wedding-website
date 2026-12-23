import { PETALS } from './palette'
import { seededRandom } from './random'
import type { StemShape } from './stem'

/** What makes one guest's flower look different from another's: its colour, and its size in px. */
export type FlowerLook = { color: string; size: number }

/** A flower a guest has planted, before it grows. */
export type Seed = FlowerLook & {
	/** Where it was planted, as a share of the width of the screen (0 to 1). */
	across: number
	/** How long it waits before it grows, in seconds. */
	wait: number
}

/** A flower in the bed at the end of the page. Its stem is measured in the units Stem uses. */
export type BedFlower = Seed & StemShape & { id: number; delay: number }

/**
 * Picks the look of a new flower.
 */
export function pickLook(): FlowerLook {
	return { size: 30 + Math.random() * 22, color: PETALS[Math.floor(Math.random() * PETALS.length)] }
}

/**
 * Grows a seed into a flower with a height of its own, leaning its own way.
 * @param id Which flower this is; the same one always gets the same shape.
 */
export function sprout(seed: Seed, id: number): BedFlower {
	const random = seededRandom(id + 1)
	const height = 58 + random() * 70
	const lean = random() * 36 - 18
	return { ...seed, id, bend: [-lean * 0.6, -height * 0.55], tip: [lean, -height], leaves: [0.34, 0.6], delay: -random() * 5 }
}
