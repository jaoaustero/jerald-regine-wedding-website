/** One day, in ms. */
const DAY = 24 * 60 * 60 * 1000

/** How far Manila's clock is ahead of UTC, in ms. It is the same all year. */
const MANILA = 8 * 60 * 60 * 1000

/**
 * Numbers the day a moment falls on in Manila, so two days can be compared by subtracting.
 */
function dayInManila(moment: number): number {
	return Math.floor((moment + MANILA) / DAY)
}

/**
 * Counts the days left until the wedding. Days change at midnight in Manila, wherever the guest is.
 * @param starts When the wedding starts, as written in site.json.
 * @param now The moment to count from, in ms.
 * @returns 0 on the wedding day, and less than 0 after it.
 */
export function daysUntil(starts: string, now = Date.now()): number {
	return dayInManila(Date.parse(starts)) - dayInManila(now)
}
