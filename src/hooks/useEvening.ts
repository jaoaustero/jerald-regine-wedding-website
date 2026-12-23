import { useEffect, useState } from 'react'
import type { Sky } from '../lib/daylight'
import { prefersLessMotion } from '../lib/motion'

/**
 * The skies that take turns over the RSVP, and when each one starts to show, in ms after the reply is
 * sent. By "day" the paper is bare. It is fully night before the reply card is gone (see
 * useReplyFlight), and stays so from then on.
 */
const EVENING: [at: number, sky: Sky][] = [
	[0, 'day'],
	[3900, 'sunset'],
	[4700, 'night'],
]

/**
 * Lets the evening fall over the RSVP: the sun sets, and then it is night for the fireworks.
 * @param begun Whether it has begun, which is once a guest who is coming has sent their reply.
 * @returns The sky as it is now, or undefined when there is none: before, and always for guests who
 * asked for less motion.
 */
export function useEvening(begun: boolean): Sky | undefined {
	const [sky, setSky] = useState<Sky>()
	useEffect(() => {
		if (!begun || prefersLessMotion()) return
		const timers = EVENING.map(([at, next]) => window.setTimeout(() => setSky(next), at))
		return () => timers.forEach((timer) => window.clearTimeout(timer))
	}, [begun])
	return sky
}
