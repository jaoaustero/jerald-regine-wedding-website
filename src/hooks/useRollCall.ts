import { useEffect, useState } from 'react'
import { prefersLessMotion } from '../lib/motion'

/** How long each name has its turn, in ms. */
const EACH = 2600

/**
 * Calls the names on a list one after another, once, until the guest points at one themself.
 * @param count How many names there are.
 * @param seen Whether the list can be seen; the calling waits while it can't.
 * @param first How long to wait before the first name, in ms.
 * @returns Whose turn it is, counting from 0, or -1 for no one; and a function that gives a name its turn for good.
 */
export function useRollCall(count: number, seen: boolean, first: number) {
	const [turn, setTurn] = useState(-1)
	const [pointed, setPointed] = useState(false)

	useEffect(() => {
		if (!seen || pointed || turn >= count || prefersLessMotion()) return
		const timer = window.setTimeout(() => setTurn((n) => n + 1), turn < 0 ? first : EACH)
		return () => window.clearTimeout(timer)
	}, [count, seen, first, pointed, turn])

	/** Stops the roll call at the name the guest points at. */
	const point = (i: number) => {
		setPointed(true)
		setTurn(i)
	}

	return { picked: turn < count ? turn : -1, point }
}
