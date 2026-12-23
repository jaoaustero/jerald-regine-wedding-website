/** How far down the screen a heading must have risen before the dragonfly goes to it, as a share of its height. */
const LOW_EDGE = 0.72

/** How far in from the end of a line the dragonfly lands, in px. */
const INSET = 16

/**
 * Tells whether a perch can be seen: not hidden, far enough up the screen, and not under a later sheet.
 */
function inSight(perch: Element): boolean {
	const { left, top, width, height } = perch.getBoundingClientRect()
	if (!width || top < 0 || top > window.innerHeight * LOW_EDGE) return false
	const showing = document.elementFromPoint(left + width / 2, top + height / 2)
	return Boolean(showing && perch.closest('[data-sheet]')?.contains(showing))
}

/**
 * Finds the perch on the heading the guest is reading.
 * @returns The lowest perch in sight and its place among them all, or undefined when there is none.
 */
export function perchInSight() {
	return [...document.querySelectorAll('[data-perch]')]
		.map((perch, index) => ({ perch, index }))
		.filter(({ perch }) => inSight(perch))
		.at(-1)
}

/**
 * Works out where on a perch to land: near the start or the end of the first line of the words it is on.
 * @param side Which end of the line.
 * @returns How far across the perch that is, in percent.
 */
export function landingOn(perch: Element, side: 'left' | 'right'): number {
	const words = document.createRange()
	words.selectNodeContents(perch.parentElement ?? perch)
	words.setEndBefore(perch)
	const box = perch.getBoundingClientRect()
	const pieces = [...words.getClientRects()]
	const line = pieces.filter(({ top }) => top < pieces[0].bottom)
	const x = side === 'left' ? Math.min(...line.map(({ left }) => left)) + INSET : Math.max(...line.map(({ right }) => right)) - INSET
	return ((x - box.left) / box.width) * 100
}
