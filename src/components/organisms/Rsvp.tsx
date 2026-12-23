import { useGuestLookup } from '../../context/GuestLookup'
import { Sprig } from '../atoms/Sprig'
import { Sheet } from '../molecules/Sheet'
import { ReplyDesk } from './ReplyDesk'

/**
 * The RSVP section. Every guest gets a card of their own, so someone who changes the name never
 * finds the reply or the ticket of the guest before them.
 */
export function Rsvp() {
	const { guest } = useGuestLookup()
	return (
		<Sheet id="rsvp" titled tone="paper" seed={18} className="flex flex-col items-center px-5 py-[120px]">
			<Sprig className="top-[120px] left-[max(-20px,6vw-60px)] w-[clamp(90px,13vw,190px)]" />
			<ReplyDesk key={guest?.name} />
		</Sheet>
	)
}
