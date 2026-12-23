import { seededRandom } from './random'

/**
 * Draws a torn paper edge as an SVG path inside a 1200 x 20 box.
 * @param seed Any whole number; the same seed always gives the same edge.
 */
export function tearPath(seed: number): string {
	const rand = seededRandom(seed)
	const steps = [7, 9, 12, 15, 19, 24]
	const points: string[] = []
	for (let x = 0; x < 1200; x += steps[Math.floor(rand() * steps.length)]) {
		points.push(`L${x} ${(2 + rand() * 11).toFixed(1)}`)
	}
	return `M0 21 ${points.join(' ')} L1200 6 L1200 21 Z`
}
