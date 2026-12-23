import { useEffect, useRef, useState } from 'react'
import { onScrollFrame, shareShowing } from '../lib/scroll'

/**
 * Tells whether an element can be seen: on the screen, and not under the next sheet. Its
 * animations can then wait for the guest to arrive, and rest once they have scrolled on.
 * @param share How much of the element must show, from 0 to 1.
 * @returns A ref for the element, and whether it can be seen.
 */
export function useInView<T extends Element>(share = 0.4) {
	const ref = useRef<T>(null)
	const [inView, setInView] = useState(false)

	useEffect(() => {
		/** Checks how much of the element shows. */
		const look = () => setInView(ref.current !== null && shareShowing(ref.current) >= share)
		look()
		return onScrollFrame(look)
	}, [share])

	return [ref, inView] as const
}
