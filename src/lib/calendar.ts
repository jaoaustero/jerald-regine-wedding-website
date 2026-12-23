import site from '../content/site.json'

const { starts } = site.wedding

/**
 * Writes out the day of the wedding, such as "Wednesday, 8 September 2027".
 */
export function weddingDay(): string {
	/** Writes part of the date, as it is in Manila. */
	const write = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'Asia/Manila' }).format(new Date(starts))
	return `${write({ weekday: 'long' })}, ${write({ day: 'numeric', month: 'long', year: 'numeric' })}`
}
