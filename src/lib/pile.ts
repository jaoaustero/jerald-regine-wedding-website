const COLUMNS = [
	[0.02, 0.37, 0.73],
	[0.2, 0.56, 0.96],
	[0.05, 0.43, 0.8],
]
const JITTER = [
	[0, 0.05, 0.01],
	[-0.03, 0.02, -0.06],
	[0, -0.05, -0.01],
]

/**
 * Number of rows the photo pile needs.
 * @param count How many photos there are.
 */
export function pileRows(count: number): number {
	return Math.max(1, Math.ceil(count / 3))
}

/**
 * Where a photo rests in the pile, as fractions of the free space.
 * @param index The photo's position in the list.
 * @param count How many photos there are.
 */
export function pileSlot(index: number, count: number): { x: number; y: number } {
	const rows = pileRows(count)
	const row = Math.floor(index / 3)
	const col = index % 3
	const base = rows > 1 ? row / (rows - 1) : 0
	const jitter = JITTER[row === 0 ? 0 : row === rows - 1 ? 2 : 1][col]
	return { x: COLUMNS[row % 3][col], y: Math.min(1, Math.max(0, base + jitter)) }
}

/**
 * Where the pointing hand touches a photo in the pile, as CSS lengths.
 * @param index The photo's position in the list.
 * @param count How many photos there are.
 */
export function pilePoint(index: number, count: number): { left: string; top: string } {
	const { x, y } = pileSlot(index, count)
	return {
		left: `calc((100% - var(--w)) * ${x} + var(--w) * 0.55)`,
		top: `calc((100% - var(--w) * 1.42) * ${y} + var(--w) * 0.62)`,
	}
}

/**
 * CSS height of the pile, in terms of the card width variable.
 * @param count How many photos there are.
 */
export function pileHeight(count: number): string {
	return `calc(var(--w) * 1.42 * ${1 + (pileRows(count) - 1) * 0.675})`
}
