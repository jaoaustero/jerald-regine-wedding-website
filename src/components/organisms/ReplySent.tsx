import type { Ref } from 'react'
import { location, rsvp, site } from '../../content'
import { weddingDay } from '../../lib/calendar'
import type { Guest } from '../../lib/guests'
import type { Reply } from '../../lib/rsvp'
import { Ticket } from '../molecules/Ticket'
import { RsvpThanks } from './RsvpThanks'

type Props = {
	ref: Ref<HTMLDivElement>
	guest: Guest
	reply: Reply
	/** Brings the reply card back. */
	onEdit: () => void
}

/**
 * What takes the reply card's place once it has flown off: a thank-you, and a ticket to keep for
 * guests who are coming.
 */
export function ReplySent({ ref, guest, reply, onEdit }: Props) {
	const coming = reply.answer === 'yes'
	const { church } = location
	const { ticket } = rsvp
	return (
		<div ref={ref} tabIndex={-1} className="step-in w-full max-w-[660px] outline-none">
			<RsvpThanks {...(coming ? rsvp.thanks : rsvp.thanksAnyway)} coming={coming} onEdit={onEdit}>
				{coming && (
					<div className="mt-6 mb-3 flex w-full justify-center">
						<Ticket
							heading={ticket.heading}
							name={guest.name}
							day={weddingDay()}
							place={church.name}
							time={`${ticket.time} ${church.time}`}
							seats={reply.seats}
							seatsLabel={reply.seats === 1 ? ticket.seat : ticket.seats}
							monogram={site.couple.monogram.replace('&', ' & ')}
						/>
					</div>
				)}
			</RsvpThanks>
		</div>
	)
}
