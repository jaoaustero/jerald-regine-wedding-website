/**
 * Makes a repeatable random number generator.
 * @param seed Any whole number; the same seed always gives the same run of numbers.
 * @returns A function that gives the next number, from 0 up to (but never) 1.
 */
export function seededRandom(seed: number): () => number {
	let s = seed >>> 0
	return () => {
		s = (s + 0x6d2b79f5) >>> 0
		let t = Math.imul(s ^ (s >>> 15), 1 | s)
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296
	}
}
