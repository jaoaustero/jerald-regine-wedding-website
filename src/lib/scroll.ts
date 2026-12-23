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
 * Finds the top of the sheet that slides up over the one an element is on.
 * @returns Its distance from the top of the screen, or Infinity on the last sheet.
 */
function nextSheetTop(element: Element): number {
	const own = element.closest('[data-sheet]')
	const sheets = [...document.querySelectorAll('[data-sheet]')]
	const next = own && sheets[sheets.indexOf(own) + 1]
	return next ? next.getBoundingClientRect().top : Infinity
}

/**
 * Works out how much of an element's height shows: on the screen, and not under the next sheet.
 * @returns From 0 to 1.
 */
export function shareShowing(element: Element): number {
	const { top, bottom, height } = element.getBoundingClientRect()
	const end = Math.min(bottom, window.innerHeight, nextSheetTop(element))
	return Math.max(0, end - Math.max(top, 0)) / height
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
