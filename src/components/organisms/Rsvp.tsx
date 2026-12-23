import { site } from '../../content'
import { useGuestLookup } from '../../hooks/useGuestLookup'
import { useReplyFlight } from '../../hooks/useReplyFlight'
import { Sprig } from '../atoms/Sprig'
import { ReplyParcel } from '../molecules/ReplyParcel'
import { Sheet } from '../molecules/Sheet'
import { ReplySent } from './ReplySent'
import { RsvpCard } from './RsvpCard'
import { RsvpLookup } from './RsvpLookup'
import { RsvpReply } from './RsvpReply'

/**
 * The RSVP section: a card that first finds the guest's invitation by name, then holds their reply
 * form. Once the reply is sent the card flies off, and leaves them a thank-you and their ticket.
 */
export function Rsvp() {
	const lookup = useGuestLookup()
	const flight = useReplyFlight()
	const { guest } = lookup
	return (
		<Sheet id="rsvp" titled tone="paper" seed={18} className="flex flex-col items-center px-5 py-[120px]">
			<Sprig className="top-[120px] left-[max(-20px,6vw-60px)] w-[clamp(90px,13vw,190px)]" />
			<ReplyParcel flight={flight} monogram={site.couple.monogram}>
				<RsvpCard>{guest ? <RsvpReply guest={guest} onForget={lookup.forget} onSent={flight.launch} /> : <RsvpLookup lookup={lookup} />}</RsvpCard>
			</ReplyParcel>
			{flight.stage === 'gone' && guest && flight.reply && <ReplySent ref={flight.thanksRef} guest={guest} reply={flight.reply} onEdit={flight.reopen} />}
		</Sheet>
	)
}
