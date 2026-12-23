import { useEffect, useState } from 'react'

/**
 * Gives each of a number of things its turn, one after another, round and round.
 * @param count How many take turns.
 * @param every How long a turn lasts, in ms.
 * @param running Turns only pass while this is true.
 * @returns Whose turn it is, counting from 0.
 */
export function useTurns(count: number, every: number, running: boolean): number {
	const [turn, setTurn] = useState(0)
	useEffect(() => {
		if (!running || count < 2) return
		const timer = window.setInterval(() => setTurn((n) => (n + 1) % count), every)
		return () => window.clearInterval(timer)
	}, [count, every, running])
	return turn
}
