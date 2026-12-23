import { useEffect, useRef, useState, type AnimationEvent } from 'react'
import { prefersLessMotion } from '../lib/motion'

/** How long yesterday's page stays up once guests can see it, in ms. */
const STAYS = 3000

/**
 * Tears yesterday's page off the calendar, a few seconds after the calendar has popped in.
 * Guests who asked for less motion only ever see today's page.
 * @param entered Whether the hero is in. Yesterday's page goes back up each time this changes.
 * @returns Whether yesterday's page is up, torn or gone; `tear()` to tear it now; and the
 * calendar's animation handler, which follows the "pop" and "tear-off" animations in index.css.
 */
export function useTearOff(entered: boolean) {
	const [page, setPage] = useState<'up' | 'torn' | 'gone'>('up')
	const wait = useRef(0)

	useEffect(() => {
		setPage(prefersLessMotion() ? 'gone' : 'up')
		return () => window.clearTimeout(wait.current)
	}, [entered])

	/** Tears yesterday's page off straight away. */
	const tear = () => {
		window.clearTimeout(wait.current)
		if (!prefersLessMotion()) setPage('torn')
	}
	/** Starts the wait once the calendar has popped in, and clears the page once it has fallen. */
	const onAnimationEnd = ({ animationName }: AnimationEvent) => {
		if (animationName === 'pop') wait.current = window.setTimeout(tear, STAYS)
		if (animationName === 'tear-off') setPage('gone')
	}

	return { page, tear, onAnimationEnd }
}
