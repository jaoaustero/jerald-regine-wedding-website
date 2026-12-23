import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { foldCard } from '../lib/fold'
import { prefersLessMotion } from '../lib/motion'
import type { Reply } from '../lib/rsvp'
import { bringToMiddle, fillScreen } from '../lib/scroll'

/** How long it takes until the dragonfly has carried the reply away, in ms. index.css times the steps. */
const FLIGHT = 5900

/**
 * Sends the reply card off once its reply is sent: it folds up and flies away, and a thank-you
 * takes its place. Guests who asked for less motion get the thank-you at once.
 * @returns The reply that was sent, where the card is, refs for the card and the thank-you, the
 * sizes the styles need, and the action that sends the card off.
 */
export function useReplyFlight() {
	const cardRef = useRef<HTMLDivElement>(null)
	const thanksRef = useRef<HTMLDivElement>(null)
	const [reply, setReply] = useState<Reply>()
	const [stage, setStage] = useState<'here' | 'flying' | 'gone'>('here')
	const [sizes, setSizes] = useState<CSSProperties>()

	/** Folds the card up and sends it off, while the page glides to where only the RSVP is in view. */
	const launch = (sent: Reply) => {
		setReply(sent)
		const card = cardRef.current
		if (!card || prefersLessMotion()) return setStage('gone')
		setSizes(foldCard(card, fillScreen(card)))
		setStage('flying')
	}

	useEffect(() => {
		if (stage !== 'flying') return
		const timer = setTimeout(() => setStage('gone'), FLIGHT)
		return () => clearTimeout(timer)
	}, [stage])

	// The card and the thank-you are not equally tall, so the page jumps as one takes the other's
	// place. This puts the thank-you in the middle of the screen, and lets screen readers read it.
	useLayoutEffect(() => {
		if (stage !== 'gone' || !thanksRef.current) return
		bringToMiddle(thanksRef.current)
		thanksRef.current.focus({ preventScroll: true })
	}, [stage])

	return { reply, stage, sizes, cardRef, thanksRef, launch }
}

export type ReplyFlight = ReturnType<typeof useReplyFlight>
