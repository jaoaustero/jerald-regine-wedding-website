import type { Ref } from 'react'
import { rsvp } from '../../content'
import type { Guest } from '../../lib/guests'
import type { Reply } from '../../lib/rsvp'
import { Skyrocket } from '../atoms/illustrations/Skyrocket'
import { GuestTicket } from './GuestTicket'
import { RsvpThanks } from './RsvpThanks'

type Props = {
	ref: Ref<HTMLDivElement>
	guest: Guest
	reply: Reply
	/** Whether it is night over the RSVP, so the words have to be light. */
	night: boolean
}

/**
 * What takes the reply card's place once it has flown off: a thank-you, and for guests who are
 * coming a firework that bursts into a heart, with their ticket in it. It is as high as the screen,
 * so the sheets above and below stay out of sight as it comes.
 */
export function ReplySent({ ref, guest, reply, night }: Props) {
	const coming = reply.answer === 'yes'
	return (
		<div
			ref={ref}
			tabIndex={-1}
			className={`reply-sent relative flex min-h-[calc(100lvh-192px)] w-full max-w-[660px] items-center justify-center outline-none ${night ? 'by-night' : ''}`}
		>
			<RsvpThanks {...(coming ? rsvp.thanks : rsvp.thanksAnyway)} coming={coming}>
				{coming && (
					<div className="relative mt-6 mb-3 flex w-full justify-center">
						<Skyrocket heart color="#F2B8C6" at={-0.2} className="top-1/2 left-1/2 w-[min(660px,108vw)] -translate-1/2" />
						<GuestTicket guest={guest} seats={reply.seats} />
					</div>
				)}
			</RsvpThanks>
		</div>
	)
}
