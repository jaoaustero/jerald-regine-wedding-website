import { useState } from 'react'

/** The colours of the fireworks in the schedule. */
const COLORS = ['#F6DE9C', '#D9C9EE', '#BFD8BC', '#F7CDB0', '#F2B8C6']

/** When the first firework goes up, in seconds after nightfall, and how soon the rest of the first round follow. */
const FIRST = 2.6
const SOON = 0.6

/** How many fireworks to keep once the next is lit. The oldest of them has always faded by then. */
const KEEP = 6

export type Firework = {
	id: number
	/** The place it bursts at, one of those given to useFireworks. */
	place: string
	color: string
	/** When it goes up, in seconds after it is lit. */
	at: number
	heart?: boolean
	/** How far off its place it bursts, to the right and down, in vw. */
	drift?: [x: number, y: number]
	/** How big it is, compared to the others at its place. */
	scale?: number
}

/** Picks any number between two others. */
const between = (low: number, high: number) => low + Math.random() * (high - low)

/** Picks any item, but none of those that were used just now. */
function another<T>(items: T[], used: T[]): T {
	const rest = items.filter((item) => !used.includes(item))
	return rest[Math.floor(Math.random() * rest.length)]
}

/**
 * Works out the firework that follows the ones before it. About one in five is a heart.
 */
function follow(before: Firework[], places: string[]): Firework {
	const latest = before.slice(-3)
	const usedPlaces = latest.map(({ place }) => place)
	const usedColors = latest.map(({ color }) => color)
	return {
		id: before.at(-1)!.id + 1,
		place: another(places, usedPlaces),
		color: another(COLORS, usedColors),
		at: between(0.9, 2),
		heart: Math.random() < 0.2,
		drift: [between(-4, 4), between(-3, 3)],
		scale: between(0.75, 1.1),
	}
}

/**
 * Keeps fireworks going up without end. The first round has one at each place. From then on each one
 * that goes up has the next one lit, always a little different, so the show never repeats itself.
 * It has no clock of its own: while the animations are paused, nothing new is lit.
 * @param places Where they can burst, at least 4 places.
 * @returns The fireworks to draw, and `light()`, to call with the id of each one as it goes up.
 */
export function useFireworks(places: string[]) {
	const [fireworks, setFireworks] = useState<Firework[]>(() =>
		places.map((place, i) => ({ id: i, place, color: COLORS[i % COLORS.length], at: FIRST + i * SOON })),
	)

	/** Lights the next firework, if the one that goes up is the newest. */
	const light = (id: number) => {
		if (id === fireworks.at(-1)!.id) setFireworks([...fireworks.slice(-KEEP), follow(fireworks, places)])
	}

	return { fireworks, light }
}
