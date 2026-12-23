import { rsvp } from '../../content'
import { useGuestLookup } from '../../hooks/useGuestLookup'
import { TAPE_COLORS } from '../../lib/palette'
import { Sprig } from '../atoms/Sprig'
import { Tape } from '../atoms/Tape'
import { Sheet } from '../molecules/Sheet'
import { RsvpLookup } from './RsvpLookup'
import { RsvpReply } from './RsvpReply'

/**
 * The RSVP section: a taped paper card that first finds the guest's invitation by name,
 * then holds their reply form.
 */
export function Rsvp() {
	const lookup = useGuestLookup()
	return (
		<Sheet id="rsvp" titled tone="paper" seed={18} className="flex flex-col items-center px-5 py-[120px]">
			<Sprig className="top-[120px] left-[max(-20px,6vw-60px)] w-[clamp(90px,13vw,190px)]" />
			<div className="rise relative flex w-full max-w-[620px] flex-col gap-[30px] bg-card px-[clamp(22px,5vw,56px)] py-[clamp(36px,6vw,60px)] shadow-[0_24px_50px_-30px_rgba(47,58,51,.5)]">
				<Tape width={140} color={TAPE_COLORS[1]} rotate={-2} />
				<header className="flex flex-col items-center gap-1.5 text-center">
					<p className="m-0 font-hand text-[28px] leading-tight text-rose">
						{rsvp.kicker} {rsvp.deadline}
					</p>
					<h2 id="rsvp-title" className="m-0 font-serif text-[clamp(34px,4.4vw,48px)] leading-tight font-normal">
						{rsvp.title}
					</h2>
				</header>
				{lookup.guest ? <RsvpReply guest={lookup.guest} onForget={lookup.forget} /> : <RsvpLookup lookup={lookup} />}
			</div>
		</Sheet>
	)
}
