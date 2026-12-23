import { site } from '../../content'
import { useGuestLookup } from '../../context/GuestLookup'
import { useEvening } from '../../hooks/useEvening'
import { useReplyFlight } from '../../hooks/useReplyFlight'
import { EveningSky } from '../molecules/EveningSky'
import { ReplyParcel } from '../molecules/ReplyParcel'
import { ReplySent } from './ReplySent'
import { RsvpCard } from './RsvpCard'
import { RsvpLookup } from './RsvpLookup'
import { RsvpReply } from './RsvpReply'

/**
 * Where one guest replies: a card that finds their invitation by name, unless the envelope did
 * already, then holds their reply form. Once the reply is sent the card flies off, and leaves them
 * a thank-you. Guests who are coming also get fireworks, and their ticket.
 */
export function ReplyDesk() {
	const { guest } = useGuestLookup()
	const flight = useReplyFlight()
	const { reply, stage } = flight
	const sky = useEvening(reply?.answer === 'yes')
	return (
		<>
			{sky && <EveningSky sky={sky} />}
			{stage !== 'gone' && (
				<ReplyParcel flight={flight} monogram={site.couple.monogram}>
					<RsvpCard>{guest ? <RsvpReply guest={guest} onSent={flight.launch} /> : <RsvpLookup />}</RsvpCard>
				</ReplyParcel>
			)}
			{stage === 'gone' && guest && reply && <ReplySent ref={flight.thanksRef} guest={guest} reply={reply} night={sky === 'night'} />}
		</>
	)
}
