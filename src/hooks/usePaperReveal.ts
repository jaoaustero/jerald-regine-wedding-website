import { useLayoutEffect, useRef } from 'react'
import type { Stage } from './useIntro'

/** The names wait for the first folds to open (".fold" in index.css) and only reach a side fold once it lies flat. */
const FLIGHT: KeyframeAnimationOptions = { delay: 250, duration: 1500, easing: 'cubic-bezier(0.7, 0, 0.2, 1)', fill: 'backwards' }
/** Gap between one piece of the hero showing up and the next, in ms. */
const STAGGER = 130

/**
 * Tells the folds where the letter sits on screen, so they hinge on its edges.
 */
function hingeFolds(folds: HTMLElement, letter: HTMLElement): void {
	const { left, top, width, height } = letter.getBoundingClientRect()
	const place = { x: left, y: top, w: width, h: height }
	for (const [name, px] of Object.entries(place)) folds.style.setProperty(`--letter-${name}`, `${px}px`)
}

/**
 * Moves one word of the hero title from its place on the letter to its own place,
 * so it lands right even when the title wraps onto more lines than the letter's.
 */
function flyWord(word: Element, origin: Element): Animation {
	const from = origin.getBoundingClientRect()
	const to = word.getBoundingClientRect()
	const x = from.left + from.width / 2 - (to.left + to.width / 2)
	const y = from.top + from.height / 2 - (to.top + to.height / 2)
	return word.animate({ transform: [`translate(${x}px, ${y}px) scale(${from.width / to.width})`, 'none'] }, FLIGHT)
}

/**
 * Gives every ".reveal" element its turn to show up, in a new random order each time.
 */
function scatterReveals(sheet: HTMLElement): void {
	const items = [...sheet.querySelectorAll<HTMLElement | SVGElement>('.reveal')]
	for (let i = items.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1))
		;[items[i], items[j]] = [items[j], items[i]]
	}
	items.forEach((item, turn) => item.style.setProperty('--reveal-delay', `${turn * STAGGER}ms`))
}

/**
 * Turns the letter from the envelope into the hero: the paper unfolds until it
 * covers the screen while the names on it glide to where the hero title sits.
 * @param stage The current step of the opening; the paper opens during "unfold".
 * @returns Refs for the letter in the envelope, the folds around it and the hero title.
 */
export function usePaperReveal(stage: Stage) {
	const letterRef = useRef<HTMLDivElement>(null)
	const foldsRef = useRef<HTMLDivElement>(null)
	const titleRef = useRef<HTMLHeadingElement>(null)

	useLayoutEffect(() => {
		const letter = letterRef.current
		const folds = foldsRef.current
		const title = titleRef.current
		const sheet = title?.closest<HTMLElement>('[data-sheet]')
		if (stage !== 'unfold' || !letter || !folds || !title || !sheet) return
		scatterReveals(sheet)
		hingeFolds(folds, letter)
		const origins = letter.querySelectorAll('[data-word]')
		const flights = [...title.querySelectorAll('[data-word]')].map((word, i) => flyWord(word, origins[i]))
		return () => flights.forEach((flight) => flight.cancel())
	}, [stage])

	return { letterRef, foldsRef, titleRef }
}
