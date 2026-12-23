import { useEffect, useRef } from 'react'
import { prefersLessMotion } from '../lib/motion'

/** How far things lean for every pixel swiped, and at most, in degrees. */
const PER_PIXEL = 0.6
const MOST = 11
/** The swipe is over once nothing has moved for this long, in ms. */
const OVER_AFTER = 90

/**
 * Makes what hangs on a line lean as the line is swiped along, and swing back once it stops.
 * @returns A ref for the element that scrolls sideways. It gets the angle as --lean, and data-swiping while it moves.
 */
export function useLean<T extends HTMLElement>() {
	const ref = useRef<T>(null)

	useEffect(() => {
		const line = ref.current
		if (!line || prefersLessMotion()) return
		let at = line.scrollLeft
		let timer = 0

		/** Lets everything hang straight again. */
		const rest = () => {
			line.style.setProperty('--lean', '0deg')
			line.removeAttribute('data-swiping')
		}
		/** Leans everything against the way the line moves, more the faster it goes. */
		const lean = () => {
			const by = line.scrollLeft - at
			at = line.scrollLeft
			line.style.setProperty('--lean', `${Math.max(-MOST, Math.min(MOST, -by * PER_PIXEL)).toFixed(1)}deg`)
			line.toggleAttribute('data-swiping', true)
			window.clearTimeout(timer)
			timer = window.setTimeout(rest, OVER_AFTER)
		}

		line.addEventListener('scroll', lean, { passive: true })
		return () => {
			line.removeEventListener('scroll', lean)
			window.clearTimeout(timer)
		}
	}, [])

	return ref
}
