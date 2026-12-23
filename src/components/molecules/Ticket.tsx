import { TAPE_COLORS } from '../../lib/palette'
import { Eyebrow } from '../atoms/Eyebrow'
import { Tape } from '../atoms/Tape'
import { WobblyLine } from '../atoms/WobblyLine'

type Props = {
	/** Small line at the top, such as "Keep this for the day". */
	heading: string
	/** Whose ticket it is. */
	name: string
	/** The day, written out. */
	day: string
	place: string
	/** When to be there, such as "ceremony at 02:15 PM". */
	time: string
	/** How many seats, and the words above that number. */
	seats: number
	seatsLabel: string
	/** The couple's letters, at the bottom of the stub. */
	monogram: string
}

/**
 * A paper ticket for the wedding, with a stub that says how many seats are kept.
 * On phones the stub hangs under the ticket instead of beside it.
 */
export function Ticket({ heading, name, day, place, time, seats, seatsLabel, monogram }: Props) {
	return (
		<div className="ticket-in relative w-full max-w-[620px] -rotate-[1.4deg] text-left drop-shadow-[0_16px_18px_rgba(47,58,51,.2)]">
			<div className="ticket flex flex-col sm:flex-row">
				<div className="flex flex-1 flex-col gap-0.5 bg-card px-7 pt-8 pb-6 sm:pl-9">
					<Eyebrow>{heading}</Eyebrow>
					<p className="mt-0.5 mb-1.5 font-serif text-[clamp(26px,7vw,33px)] leading-tight">{name}</p>
					<p className="m-0">{day}</p>
					<p className="m-0">{place}</p>
					<p className="mt-1 mb-2 font-hand text-[26px] leading-tight text-rose-deep">{time}</p>
					<WobblyLine className="w-full max-w-[250px]" />
				</div>
				<div className="ticket-stub flex flex-none items-center justify-center gap-x-3 bg-[#F8E3E8] text-center text-[#8C354C] sm:flex-col">
					<p className="m-0 font-hand text-[25px] leading-none">{seatsLabel}</p>
					<p className="m-0 font-serif text-[56px] leading-none text-ink lining-nums sm:text-[78px]">{seats}</p>
					<p className="m-0 font-serif text-xl italic">{monogram}</p>
				</div>
			</div>
			<Tape width={110} color={TAPE_COLORS[2]} rotate={3} style={{ left: '30%' }} />
		</div>
	)
}
