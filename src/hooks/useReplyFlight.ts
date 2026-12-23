import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { foldCard } from '../lib/fold'
import { prefersLessMotion } from '../lib/motion'
import type { Reply } from '../lib/rsvp'
import { bringToMiddle } from '../lib/scroll'

/** How long it takes until the dragonfly has carried the reply away, in ms. index.css times the steps. */
const FLIGHT = 5900

/**
 * Sends the reply card off once its reply is sent: it folds up and flies away, and a thank-you
 * takes its place. The card stays on the page, hidden, so the guest can still change their reply.
 * Guests who asked for less motion get the thank-you at once.
 * @returns The reply that was sent, where the card is, refs for the card and the thank-you, the
 * sizes the styles need, and the actions that send the card off and bring it back.
 */
export function useReplyFlight() {
	const cardRef = useRef<HTMLDivElement>(null)
	const thanksRef = useRef<HTMLDivElement>(null)
	const [reply, setReply] = useState<Reply>()
	const [stage, setStage] = useState<'here' | 'flying' | 'gone'>('here')
	const [sizes, setSizes] = useState<CSSProperties>()

	/** Folds the card up and sends it off. */
	const launch = (sent: Reply) => {
		setReply(sent)
		if (cardRef.current) setSizes(foldCard(cardRef.current))
		setStage(prefersLessMotion() ? 'gone' : 'flying')
	}

	/** Brings the card back, filled in as it was. */
	const reopen = () => setStage('here')

	useEffect(() => {
		if (stage !== 'flying') return
		const timer = setTimeout(() => setStage('gone'), FLIGHT)
		return () => clearTimeout(timer)
	}, [stage])

	// The card and the thank-you are not equally tall, so the page jumps as one takes the other's
	// place. This puts the new one in the middle of the screen, and lets screen readers read it.
	useLayoutEffect(() => {
		const shown = stage === 'gone' ? thanksRef.current : cardRef.current
		if (!reply || !shown || stage === 'flying') return
		bringToMiddle(shown)
		shown.focus({ preventScroll: true })
	}, [stage, reply])

	return { reply, stage, sizes, cardRef, thanksRef, launch, reopen }
}

export type ReplyFlight = ReturnType<typeof useReplyFlight>
