import { useEffect, useRef } from 'react'
import { flyTo, takeOff, type Flight } from '../lib/flight'
import { sparkleTrail } from '../lib/sparkle'

/** How long the dragonfly keeps beating its wings after the mouse stops, in ms. */
const LANDS_AFTER = 400

/** What guests can press. Over these the dragonfly circles the spot. */
const PRESSABLE = 'a[href], button:enabled, label, summary, [role="button"]'

/**
 * Puts the dragonfly above everything else on the page, open dialogs included.
 */
function rise(fly: HTMLElement) {
	if (fly.matches(':popover-open')) fly.hidePopover()
	fly.showPopover()
}

/**
 * Notes what the mouse is over. The dragonfly circles things that can be pressed, and
 * steps aside wherever the styles leave the usual cursor showing, as in text boxes.
 */
function look(fly: HTMLElement, under: Element) {
	fly.toggleAttribute('data-near', under.matches('dialog') || Boolean(under.closest(PRESSABLE)))
	fly.toggleAttribute('data-on', getComputedStyle(under).cursor === 'none')
}

/**
 * Makes the dragonfly go where the mouse goes, until the returned function is called.
 */
function follow(fly: HTMLElement) {
	const page = document.documentElement
	const off = new AbortController()
	const shed = sparkleTrail([...fly.querySelectorAll('[data-spark]')])
	let flight: Flight | null = null
	let under: EventTarget | null = null
	let landing = 0

	/** Folds the wings and levels out once the mouse has been still for a moment. */
	const land = () => {
		fly.removeAttribute('data-flying')
		fly.style.setProperty('--pitch', '0deg')
	}
	/** Hides the dragonfly while there is no mouse to follow. */
	const hide = () => {
		under = null
		fly.removeAttribute('data-on')
	}
	/** Brings the dragonfly out in place of the usual cursor. */
	const arrive = () => {
		rise(fly)
		page.classList.add('has-dragonfly')
	}
	/** Looks at what is under the mouse, unless a press is holding on to something. */
	const see = (target: Element) => {
		if (target !== under && !fly.hasAttribute('data-down')) look(fly, (under = target))
	}
	/** Flies to the mouse. The first move is what brings the dragonfly out. */
	const move = ({ pointerType, target, clientX, clientY }: PointerEvent) => {
		if (pointerType === 'touch' || !(target instanceof Element)) return
		if (!flight) arrive()
		flight = flight ? flyTo(flight, clientX, clientY) : takeOff(clientX, clientY)
		fly.style.setProperty('--x', `${clientX}px`)
		fly.style.setProperty('--y', `${clientY}px`)
		fly.style.setProperty('--pitch', `${flight.pitch.toFixed(1)}deg`)
		fly.toggleAttribute('data-left', flight.facing < 0)
		fly.toggleAttribute('data-flying', true)
		see(target)
		if (fly.hasAttribute('data-on')) shed(flight.tow.x, flight.tow.y)
		window.clearTimeout(landing)
		landing = window.setTimeout(land, LANDS_AFTER)
	}
	/** Looks again when something new comes under a still mouse, as when the page scrolls beneath it. */
	const meet = ({ pointerType, target }: PointerEvent) => {
		if (under && pointerType !== 'touch' && target instanceof Element) see(target)
	}
	/** Dips on a press, and leaves when a finger takes over. */
	const press = ({ pointerType }: PointerEvent) => (pointerType === 'touch' ? hide() : fly.toggleAttribute('data-down', true))

	const dialogs = new MutationObserver(() => flight && rise(fly))
	dialogs.observe(document.body, { subtree: true, attributeFilter: ['open'] })
	window.addEventListener('pointermove', move, { signal: off.signal, passive: true })
	window.addEventListener('pointerover', meet, { signal: off.signal, passive: true })
	window.addEventListener('pointerdown', press, { signal: off.signal })
	window.addEventListener('pointerup', () => fly.removeAttribute('data-down'), { signal: off.signal })
	window.addEventListener('pointercancel', () => fly.removeAttribute('data-down'), { signal: off.signal })
	page.addEventListener('pointerleave', hide, { signal: off.signal })

	return () => {
		off.abort()
		dialogs.disconnect()
		window.clearTimeout(landing)
		page.classList.remove('has-dragonfly')
		if (fly.matches(':popover-open')) fly.hidePopover()
	}
}

/**
 * Turns an element into the mouse cursor: a dragonfly that goes where the mouse goes.
 * It gives the element the mouse's place as --x and --y and the climb as --pitch, and
 * marks it with data-on (showing), data-flying (the mouse is moving), data-left (facing
 * left), data-near (over something to press) and data-down (pressing), for the styles in
 * index.css to use. Anything inside it marked data-spark becomes a sparkle in its trail.
 * Guests on touch screens, and guests who asked for less motion, keep their usual cursor.
 * @returns A ref for the element. It needs the popover attribute, so it can sit above dialogs.
 */
export function useDragonfly<T extends HTMLElement>() {
	const ref = useRef<T>(null)
	useEffect(() => {
		const fly = ref.current
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
		if (!fly || still || !('showPopover' in fly)) return
		return follow(fly)
	}, [])
	return ref
}
