/**
 * Scrolls to a section by its id. The sections are sticky sheets, so the browser's own
 * anchor jump lands in the wrong place; this adds up the sheets above instead.
 */
export function scrollToSection(id: string): void {
	const sheets = Array.from(document.querySelectorAll<HTMLElement>('[data-sheet]'))
	let top = 0
	for (const sheet of sheets) {
		if (sheet.id === id) break
		top += sheet.offsetHeight
	}
	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
	window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
}

/**
 * Calls something as the page scrolls or changes size, once per frame at most.
 * @returns A function that stops it.
 */
export function onScrollFrame(look: () => void): () => void {
	let frame = 0
	/** Asks for a call on the next frame, unless one is coming already. */
	const ask = () => {
		frame ||= requestAnimationFrame(() => {
			frame = 0
			look()
		})
	}
	window.addEventListener('scroll', ask, { passive: true })
	window.addEventListener('resize', ask)
	return () => {
		window.removeEventListener('scroll', ask)
		window.removeEventListener('resize', ask)
		cancelAnimationFrame(frame)
	}
}
