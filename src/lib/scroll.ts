/**
 * Finds how far down the page a sheet starts, by adding up the sheets above it.
 */
function startOf(own: Element | null): number {
	let top = 0
	for (const sheet of document.querySelectorAll<HTMLElement>('[data-sheet]')) {
		if (sheet === own) break
		top += sheet.offsetHeight
	}
	return top
}

/**
 * Scrolls to a section by its id. The sections are sticky sheets, so the browser's own
 * anchor jump lands in the wrong place; this adds up the sheets above instead.
 */
export function scrollToSection(id: string): void {
	const top = startOf(document.getElementById(id))
	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
	window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
}

/**
 * Jumps to where an element is in the middle of the screen, or starts at the top of it when it
 * does not fit.
 */
export function bringToMiddle(element: Element): void {
	const sheet = element.closest('[data-sheet]')
	if (!sheet) return
	const { top, height } = element.getBoundingClientRect()
	const above = Math.max(24, (window.innerHeight - height) / 2)
	window.scrollTo({ top: startOf(sheet) + top - sheet.getBoundingClientRect().top - above, behavior: 'instant' })
}

/** How far the torn edge of the next sheet sticks out above it, with its shadow, in px. */
const TORN = 24

/**
 * Glides to the nearest place where the sheet an element is on fills the screen, so that the sheets
 * above and below are out of sight.
 * @returns How far up the screen the element moves on the way, in px.
 */
export function fillScreen(element: Element): number {
	const sheet = element.closest<HTMLElement>('[data-sheet]')
	if (!sheet) return 0
	const start = startOf(sheet)
	const spare = Math.max(0, sheet.offsetHeight - window.innerHeight - TORN)
	const top = Math.min(Math.max(window.scrollY, start), start + spare)
	const rise = sheet.getBoundingClientRect().top - (start - top)
	window.scrollTo({ top, behavior: 'smooth' })
	return rise
}

/** Where the top of an element must be for the way through it to begin, as a share of the screen's height. */
const BEGIN = 0.5

/** How far the next sheet slides up over an element's sheet before the way through ends, in px. */
const OVERLAP = 120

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
 * Works out how far the page has scrolled through an element. That begins when its top is halfway
 * up the screen, and ends soon after its sheet comes to rest and the next one starts to cover it.
 * @returns From 0 to 1.
 */
export function scrolledThrough(element: Element): number {
	const sheet = element.closest<HTMLElement>('[data-sheet]')
	if (!sheet) return 0
	const { top } = element.getBoundingClientRect()
	const paper = sheet.getBoundingClientRect()
	const begin = window.innerHeight * BEGIN
	const rest = Math.min(0, window.innerHeight - paper.height) + top - paper.top
	const covered = Math.max(0, paper.bottom - nextSheetTop(element))
	return Math.max(0, Math.min((begin - top + covered) / (begin - rest + OVERLAP), 1))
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
