/** Words after a surname that are not part of it. */
const SUFFIXES = new Set(['jr', 'sr', 'ii', 'iii', 'iv', 'v'])

/** Words that belong to the surname after them, as in "Dela Cruz" or "Van Dyke". */
const PARTICLES = new Set(['de', 'del', 'dela', 'la', 'las', 'los', 'delos', 'di', 'da', 'van', 'von', 'der', 'san', 'sta', 'santa', 'mc', 'st'])

export type NameParts = { given: string[]; last: string }

/**
 * Splits a full name into its given names and surname, ignoring case, accents,
 * punctuation, middle initials and suffixes such as "Jr.".
 * @param fullName A name as a guest would type it, such as "John D. Doe".
 * @returns The given names and the surname, or null when there are fewer than two words.
 */
export function nameParts(fullName: string): NameParts | null {
	const words = fullName
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z\s-]/g, ' ')
		.split(/[\s-]+/)
		.filter((w) => w && !SUFFIXES.has(w))
	if (words.length < 2) return null

	let start = words.length - 1
	while (start > 1 && PARTICLES.has(words[start - 1])) start--
	const given = words.slice(0, start).filter((w) => w.length > 1)
	const last = words.slice(start).join('')
	return given.length ? { given, last } : null
}

/**
 * Tells whether two full names are the same person: the surnames match and they share
 * at least one given name, so "John Doe", "John D. Doe" and "John Allan Doe" all match.
 * @param a One full name.
 * @param b The other full name.
 */
export function sameName(a: string, b: string): boolean {
	const x = nameParts(a)
	const y = nameParts(b)
	return !!x && !!y && x.last === y.last && x.given.some((g) => y.given.includes(g))
}
