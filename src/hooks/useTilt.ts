import { useEffect, useRef } from 'react'

/**
 * Lets an element lean towards the mouse. As the mouse moves across the window it
 * sets --tilt-x and --tilt-y on the element, each from -1 (left, top) to 1 (right,
 * bottom), for the styles to use.
 * @returns A ref for the element.
 */
export function useTilt<T extends HTMLElement>() {
	const ref = useRef<T>(null)
	useEffect(() => {
		const lean = ({ pointerType, clientX, clientY }: PointerEvent) => {
			if (pointerType !== 'mouse') return
			ref.current?.style.setProperty('--tilt-x', ((clientX / window.innerWidth) * 2 - 1).toFixed(3))
			ref.current?.style.setProperty('--tilt-y', ((clientY / window.innerHeight) * 2 - 1).toFixed(3))
		}
		window.addEventListener('pointermove', lean)
		return () => window.removeEventListener('pointermove', lean)
	}, [])
	return ref
}
