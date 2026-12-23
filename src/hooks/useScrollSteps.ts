import { useEffect, useRef, useState } from 'react'
import { prefersLessMotion } from '../lib/motion'
import { onScrollFrame, scrolledThrough } from '../lib/scroll'

/**
 * Goes through a number of steps as the page scrolls past an element. Guests can also jump to a
 * step, which then stays until the page has scrolled on to another one. For guests who asked for
 * less motion nothing follows the scrolling: the last step shows until they jump to another.
 * @param count How many steps there are.
 * @returns A ref for the element, the current step, and a function that jumps to one.
 */
export function useScrollSteps<T extends Element>(count: number) {
	const ref = useRef<T>(null)
	const [step, setStep] = useState(() => (prefersLessMotion() ? count - 1 : 0))

	useEffect(() => {
		if (prefersLessMotion()) return
		let last = 0
		/** Moves to the step the page has scrolled to, once that is a new one. */
		const look = () => {
			const next = ref.current ? Math.min(Math.floor(scrolledThrough(ref.current) * count), count - 1) : 0
			if (next !== last) setStep(next)
			last = next
		}
		look()
		return onScrollFrame(look)
	}, [count])

	return [ref, step, setStep] as const
}
