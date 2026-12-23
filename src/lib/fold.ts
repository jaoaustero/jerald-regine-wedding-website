import type { CSSProperties } from 'react'

/** How wide the envelope is at most, in px. It is two thirds as high. */
const ENVELOPE = 320

/** How much of the envelope the folded card fills, across and down. */
const FILL = { x: 0.89, y: 0.86 }

/**
 * Works out how small a card has to fold to fit its envelope, and where: in the middle of the part
 * of it that is on screen.
 * @returns The sizes the styles under "The reply flies off" in index.css need.
 */
export function foldCard(card: HTMLElement): CSSProperties {
	const { top, bottom, width, height } = card.getBoundingClientRect()
	const middle = (Math.max(top, 0) + Math.min(bottom, window.innerHeight)) / 2 - top
	const envelope = Math.min(ENVELOPE, width * 0.94)
	return {
		'--envelope': `${envelope}px`,
		'--middle': `${middle}px`,
		'--shift': `${middle - height / 2}px`,
		'--fold-x': (envelope * FILL.x) / width,
		'--fold-y': (envelope * FILL.y * 2) / 3 / height,
	} as CSSProperties
}
