/** A role and the people who hold it, as written in entourage.json. */
export type Group = {
	role: string
	names: string[]
	/** The drawing above the role. */
	drawing?: string
	/** What else some of them are called, such as the best man, by their name. */
	titles?: Record<string, string | undefined>
}

/** Drawings in which the people listed below them each have a flower. */
export type PartyDrawing = 'jacket' | 'bouquet'

/**
 * Tells whether a drawing has flowers that stand for the people listed below it.
 */
export function isParty(drawing?: string): drawing is PartyDrawing {
	return drawing === 'jacket' || drawing === 'bouquet'
}
