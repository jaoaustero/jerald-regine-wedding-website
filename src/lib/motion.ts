/**
 * Tells whether the guest has asked their device for less motion.
 */
export function prefersLessMotion(): boolean {
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
