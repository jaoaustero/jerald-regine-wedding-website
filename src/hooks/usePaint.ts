import { useState } from 'react'

/** Which colour of the palette things have now, and which they had before it; -1 stands for none. */
export type Paint = {
	now: number
	was: number
	/** How many times the colour has changed, so that every change can be animated. */
	coats: number
}

/**
 * Remembers the colour a guest picks from the palette. Picking the same colour again takes it off.
 */
export function usePaint() {
	const [paint, setPaint] = useState<Paint>({ now: -1, was: -1, coats: 0 })
	/** Changes to another colour, or back to none. */
	const pick = (color: number) => setPaint(({ now, coats }) => ({ now: now === color ? -1 : color, was: now, coats: coats + 1 }))
	return { paint, pick }
}
