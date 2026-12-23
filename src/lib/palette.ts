/** Washi tape colours. */
export const TAPE_COLORS = ['rgb(240,204,118)', 'rgb(236,158,178)', 'rgb(158,200,160)', 'rgb(196,172,232)']

/** Background tints shown while a picture's "src" is still empty. */
export const TINTS = ['#F6DDE3', '#E4DAF2', '#FBEFC9', '#DCEADB', '#FBE3D2']

/** Petal colours for the small flowers. */
export const PETALS = ['#F2B8C6', '#D9C9EE', '#F6DE9C', '#BFD8BC', '#F7CDB0']

/** Colours for flowers among green leaves. */
export const POSY = ['#F2B8C6', '#D9C9EE', '#F6DE9C', '#FFFEFB', '#F7CDB0']

/** Background colour of each kind of paper sheet. */
export const TONES = {
	paper: '#FCFAF6',
	cream: '#F4EFE4',
	lilac: '#F1EEF7',
	sage: '#EDF3EA',
	blush: '#FBF1F1',
	green: '#E9F0E6',
	/** A deeper green, so the sheet under the hero stands out from it. */
	meadow: '#E1EADB',
}

export type Tone = keyof typeof TONES

/**
 * Picks an item by index, wrapping around at the end of the list.
 * @param list The items to pick from.
 * @param index Any whole number.
 */
export function cycle<T>(list: readonly T[], index: number): T {
	return list[((index % list.length) + list.length) % list.length]
}
