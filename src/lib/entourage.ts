import { entourage } from '../content'

/** Drawings in which the people listed below them each have a flower. */
export type PartyDrawing = 'jacket' | 'bouquet'

/**
 * Tells whether a drawing has flowers that stand for the people listed below it.
 */
export function isParty(drawing?: string): drawing is PartyDrawing {
	return drawing === 'jacket' || drawing === 'bouquet'
}

/**
 * Finds what else a person is called, such as the groomsman who is also the best man.
 * @param role The role they are listed under here.
 * @returns Their other role in small letters, or nothing if they have only this one.
 */
export function otherRole(name: string, role: string): string | undefined {
	const groups = entourage.rows.flatMap((row) => row.groups)
	return groups.find((group) => group.role !== role && group.names.includes(name))?.role.toLowerCase()
}
