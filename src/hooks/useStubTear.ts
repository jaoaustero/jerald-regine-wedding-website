import { type MouseEvent, useState } from 'react'
import { prefersLessMotion } from '../lib/motion'
import { scrollToSection } from '../lib/scroll'

/** How long a tapped ticket shows its tear before the page moves on, and when it is whole again, in ms. */
const SHOW = 450
const MEND = 2000

/**
 * Tears the stub off a tapped ticket, and only then scrolls to the section it leads to. Guests with a
 * mouse tear it by reaching for it (see .pass in index.css), so for them the page moves on at once.
 */
export function useStubTear(target: string) {
	const [torn, setTorn] = useState(false)
	/** Follows the link, instead of letting the browser jump. */
	const follow = (e: MouseEvent) => {
		e.preventDefault()
		if (prefersLessMotion() || window.matchMedia('(hover: hover)').matches) return scrollToSection(target)
		setTorn(true)
		setTimeout(() => scrollToSection(target), SHOW)
		setTimeout(() => setTorn(false), MEND)
	}
	return { torn, follow }
}
