import { useCallback, useEffect, useRef, useState } from 'react'

/** How long the hand stays on each item, in ms. */
const STEP_EVERY = 3400

/**
 * Runs the pointing hand that shows guests something can be hovered and pressed.
 * It tours the items while their area is on screen, until a guest presses one.
 * Put the ref and the class "nudge-area" on the area, "nudge-target" on each item,
 * "nudged" on the item at `index`, and a HandNudge inside the area.
 * @param tour Indexes of the items to visit, in order.
 * @returns A ref for the area, the item being pointed at (-1 for none), and `stop()` to end the tour.
 */
export function useNudge(tour: number[]) {
	const ref = useRef<HTMLDivElement>(null)
	const [visible, setVisible] = useState(false)
	const [learned, setLearned] = useState(false)
	const [step, setStep] = useState(0)
	const active = visible && !learned && tour.length > 0

	useEffect(() => {
		if (!ref.current || learned) return
		const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '-25% 0px' })
		observer.observe(ref.current)
		return () => observer.disconnect()
	}, [learned])

	useEffect(() => {
		if (!active || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
		const timer = window.setInterval(() => setStep((n) => n + 1), STEP_EVERY)
		return () => window.clearInterval(timer)
	}, [active])

	const stop = useCallback(() => setLearned(true), [])
	const index = active ? tour[step % tour.length] : -1

	return { ref, index, stop }
}
