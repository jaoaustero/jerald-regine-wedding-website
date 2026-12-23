import { useEffect, useRef, useState, type AnimationEvent } from 'react'
import { prefersLessMotion } from '../lib/motion'
import { landingOn, perchInSight } from '../lib/perch'
import { onScrollFrame } from '../lib/scroll'

/** One flight: the heading it ends on, where on it, and where it started from, in px from there. */
export type Hop = { perch: Element; side: 'left' | 'right'; at: number; from: { x: number; y: number } }

/** How far beyond the edge of the screen a flight may start, in px. */
const BEYOND = 70

/**
 * Works out the flight to a heading. The first one comes in from the side of the screen; later
 * ones start wherever the dragonfly is, or at the edge of the screen when it is further away.
 * @param fly The dragonfly, if it is out already.
 */
function planHop(perch: Element, index: number, fly: Element | null): Hop {
	const side = index % 2 ? 'right' : 'left'
	const at = landingOn(perch, side)
	const box = perch.getBoundingClientRect()
	const end = { x: box.left + (box.width * at) / 100, y: box.top }
	const start = fly?.getBoundingClientRect() ?? { x: side === 'left' ? window.innerWidth + BEYOND : -BEYOND, y: box.top - 160 }
	const startY = Math.max(-BEYOND, Math.min(start.y, window.innerHeight + BEYOND))
	return { perch, side, at, from: { x: Math.round(start.x - end.x), y: Math.round(startY - end.y) } }
}

/**
 * Flies the dragonfly from heading to heading as the page scrolls, on touch screens only.
 * Guests who asked for less motion find it sitting on each heading instead.
 * @returns A ref for the dragonfly, its latest hop, whether it is still on the way, and the
 * animation handler that notes when it has landed.
 */
export function useHop<T extends Element>() {
	const ref = useRef<T>(null)
	const [hop, setHop] = useState<Hop>()
	const [flying, setFlying] = useState(false)

	useEffect(() => {
		if (!window.matchMedia('(pointer: coarse)').matches) return
		let last: Element | undefined
		/** Sets off once a new heading comes into sight. */
		const look = () => {
			const next = perchInSight()
			if (!next || next.perch === last) return
			last = next.perch
			setHop(planHop(next.perch, next.index, ref.current))
			setFlying(!prefersLessMotion())
		}
		return onScrollFrame(look)
	}, [])

	/** Folds the wings once the flight is over. */
	const onAnimationEnd = ({ animationName }: AnimationEvent) => animationName === 'hop-over' && setFlying(false)

	return { ref, hop, flying, onAnimationEnd }
}
