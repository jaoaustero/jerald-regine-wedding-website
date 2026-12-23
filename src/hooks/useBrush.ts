import { useRef, type PointerEvent } from 'react'
import { prefersLessMotion } from '../lib/motion'
import { push } from '../lib/rope'

/** How soon after one push there can be another, in ms. */
const AGAIN_AFTER = 500

/**
 * Makes something on the rope swing when the mouse brushes past. Fingers swipe the whole line instead.
 * It goes by the mouse moving and not by it coming in, because what swings also passes under a mouse
 * that lies still.
 * @returns The handlers for the element that hangs on the rope.
 */
export function useBrush() {
	const touching = useRef(false)
	const pushedAt = useRef(0)

	/** Pushes it the way the mouse goes, at the moment the mouse touches it. */
	const onPointerMove = ({ pointerType, movementX, timeStamp, currentTarget }: PointerEvent<HTMLElement>) => {
		if (touching.current) return
		touching.current = true
		if (pointerType === 'touch' || prefersLessMotion() || timeStamp - pushedAt.current < AGAIN_AFTER) return
		pushedAt.current = timeStamp
		push(currentTarget, movementX < 0 ? 1 : -1)
	}
	/** The mouse has gone, or it has swung away from the mouse. */
	const onPointerLeave = () => {
		touching.current = false
	}

	return { onPointerMove, onPointerLeave }
}
