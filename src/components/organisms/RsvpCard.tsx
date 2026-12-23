import type { ReactNode } from 'react'
import { rsvp } from '../../content'
import { TAPE_COLORS } from '../../lib/palette'
import { Perch } from '../atoms/Perch'
import { Tape } from '../atoms/Tape'

/**
 * The taped paper card guests reply on, with the section's heading at the top.
 */
export function RsvpCard({ children }: { children: ReactNode }) {
	return (
		<div className="rise relative flex flex-col gap-[30px] bg-card px-[clamp(22px,5vw,56px)] py-[clamp(36px,6vw,60px)] shadow-[0_24px_50px_-30px_rgba(47,58,51,.5)]">
			<Tape width={140} color={TAPE_COLORS[1]} rotate={-2} />
			<header className="flex flex-col items-center gap-1.5 text-center">
				<p className="relative m-0 font-hand text-[28px] leading-tight text-rose">
					{rsvp.kicker} {rsvp.deadline}
					<Perch />
				</p>
				<h2 id="rsvp-title" className="m-0 font-serif text-[clamp(34px,4.4vw,48px)] leading-tight font-normal">
					{rsvp.title}
				</h2>
			</header>
			{children}
		</div>
	)
}
