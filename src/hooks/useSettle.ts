import { useLayoutEffect, useRef } from 'react'

/**
 * Brings an element that floats on a CSS animation gently to rest. The styles
 * pause the float at the same moment; this eases the element from wherever that
 * left it back to its own place, and keeps it there.
 * @param settled Whether the element should now be at rest.
 * @returns A ref for the floating element.
 */
export function useSettle<T extends HTMLElement>(settled: boolean) {
	const ref = useRef<T>(null)
	useLayoutEffect(() => {
		const element = ref.current
		if (!settled || !element) return
		const adrift = getComputedStyle(element).translate
		const landing = element.animate({ translate: [adrift, '0px 0px'] }, { duration: 500, easing: 'ease-in-out', fill: 'forwards' })
		return () => landing.cancel()
	}, [settled])
	return ref
}
