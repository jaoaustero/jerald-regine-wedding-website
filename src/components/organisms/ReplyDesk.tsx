import { site } from '../../content'
import { useGuestLookup } from '../../context/GuestLookup'
import { useReplyFlight } from '../../hooks/useReplyFlight'
import { ReplyParcel } from '../molecules/ReplyParcel'
import { ReplySent } from './ReplySent'
import { RsvpCard } from './RsvpCard'
import { RsvpLookup } from './RsvpLookup'
import { RsvpReply } from './RsvpReply'

/**
 * Where one guest replies: a card that finds their invitation by name, unless the envelope did
 * already, then holds their reply form. Once the reply is sent the card flies off, and leaves them
 * a thank-you and their ticket.
 */
export function ReplyDesk() {
	const { guest } = useGuestLookup()
	const flight = useReplyFlight()
	const { reply, stage } = flight
	return (
		<>
			{stage !== 'gone' && (
				<ReplyParcel flight={flight} monogram={site.couple.monogram}>
					<RsvpCard>{guest ? <RsvpReply guest={guest} onSent={flight.launch} /> : <RsvpLookup />}</RsvpCard>
				</ReplyParcel>
			)}
			{stage === 'gone' && guest && reply && <ReplySent ref={flight.thanksRef} guest={guest} reply={reply} />}
		</>
	)
}
