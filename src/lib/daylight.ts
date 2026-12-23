/** The colours of each painted sky, from the top down, with where each one sits. */
export const SKIES = {
	day: { 0: '#BFDDEC', 1: '#F6F3E8' },
	gold: { 0: '#E9E4D0', 1: '#F9D9A0' },
	sunset: { 0: '#C9B3DC', 0.55: '#F2B8C6', 1: '#F8C79B' },
	night: { 0: '#2D3A5A', 1: '#80739F' },
}

export type Sky = keyof typeof SKIES

/**
 * Writes a sky as a CSS background.
 */
export function skyBackground(sky: Sky): string {
	const stops = Object.entries(SKIES[sky]).map(([at, color]) => `${color} ${Number(at) * 100}%`)
	return `linear-gradient(${stops.join(', ')})`
}

/** What the view from the window looks like at one time of day. */
export type Light = {
	/** Which of the painted skies shows. */
	sky: Sky
	/** Where the sun is, in the window's own units. */
	sun: readonly [x: number, y: number]
	/** How much darker than by day it is, from 0 to 1. */
	shade: number
	/** Whether the string lights are up. */
	party: boolean
}

/** The light through the day, and the hour each one starts. In September the sun sets around 6 PM in Manila. */
const LIGHTS: (Light & { from: number })[] = [
	{ from: 0, sky: 'night', sun: [310, 600], shade: 0.42, party: true },
	{ from: 5.5, sky: 'day', sun: [130, 112], shade: 0, party: false },
	{ from: 14, sky: 'day', sun: [176, 96], shade: 0, party: false },
	{ from: 15.5, sky: 'gold', sun: [246, 178], shade: 0, party: false },
	{ from: 16.5, sky: 'gold', sun: [280, 262], shade: 0, party: false },
	{ from: 17.25, sky: 'sunset', sun: [296, 340], shade: 0.06, party: false },
	{ from: 17.75, sky: 'sunset', sun: [304, 430], shade: 0.16, party: true },
	{ from: 18.75, sky: 'night', sun: [310, 600], shade: 0.42, party: true },
]

/**
 * Reads a time such as "02:15 PM" as hours since midnight, which is 14.25.
 * @returns Noon when it is not written like that.
 */
function hoursOf(time: string): number {
	const [, hours, minutes, half] = time.match(/(\d{1,2}):(\d{2})\s*([AP])M/i) ?? []
	if (!half) return 12
	return (Number(hours) % 12) + Number(minutes) / 60 + (half.toUpperCase() === 'P' ? 12 : 0)
}

/**
 * Finds the light at a time of day.
 * @param time The time as written in schedule.json, such as "02:15 PM".
 */
export function lightAt(time: string): Light {
	const hours = hoursOf(time)
	return LIGHTS.filter(({ from }) => from <= hours).at(-1)!
}
