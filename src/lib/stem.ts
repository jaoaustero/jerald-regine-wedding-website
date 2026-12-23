export type Point = [x: number, y: number]

/** The line a flower stem follows, measured from its base at 0,0. Up is negative. */
export type StemShape = {
	/** The point the stem curves towards. */
	bend: Point
	/** Where the stem ends. */
	tip: Point
	/** How far along the stem each leaf sits, from 0 (base) to 1 (tip). */
	leaves: number[]
}

/** A leaf's place on its stem: how far along, where that is, and the way it points in degrees. */
export type Leaf = { at: number; x: number; y: number; angle: number }

/** How far a leaf leans away from its stem, in degrees. */
const LEAN = 56

/**
 * Works out where each leaf of a stem sits. Leaves take turns on either side,
 * each pointing onwards and away from the stem.
 */
export function leavesOf({ bend, tip, leaves }: StemShape): Leaf[] {
	return leaves.map((at, i) => {
		const rest = 1 - at
		const heading = Math.atan2(rest * bend[1] + at * (tip[1] - bend[1]), rest * bend[0] + at * (tip[0] - bend[0]))
		return {
			at,
			x: 2 * rest * at * bend[0] + at * at * tip[0],
			y: 2 * rest * at * bend[1] + at * at * tip[1],
			angle: (heading * 180) / Math.PI + (i % 2 ? LEAN : -LEAN),
		}
	})
}
