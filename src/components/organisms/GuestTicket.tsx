import { location, rsvp, site } from '../../content'
import { weddingDay } from '../../lib/calendar'
import type { Guest } from '../../lib/guests'
import { Ticket } from '../molecules/Ticket'

const { ticket } = rsvp
const { church } = location

/**
 * The ticket of a guest who is coming, with the seats they asked for.
 */
export function GuestTicket({ guest, seats }: { guest: Guest; seats: number }) {
	return (
		<Ticket
			heading={ticket.heading}
			name={guest.name}
			day={weddingDay()}
			place={church.name}
			time={`${ticket.time} ${church.time}`}
			seats={seats}
			seatsLabel={seats === 1 ? ticket.seat : ticket.seats}
			monogram={site.couple.monogram.replace('&', ' & ')}
		/>
	)
}
