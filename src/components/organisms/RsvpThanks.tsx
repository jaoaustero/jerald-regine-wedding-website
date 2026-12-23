import type { ReactNode } from 'react'
import { rsvp } from '../../content'
import { Bloom } from '../atoms/Bloom'
import { Perch } from '../atoms/Perch'
import { AddToCalendar } from '../molecules/AddToCalendar'

type Props = {
	title: string
	body: string
	/** Whether the guest is coming, so they can save the date in their calendar. */
	coming: boolean
	/** Shown under the words, such as the guest's ticket. */
	children?: ReactNode
}

/**
 * What guests see after replying. A flower opens, the title is written, and the rest follows (see
 * "The thank-you" in index.css).
 */
export function RsvpThanks({ title, body, coming, children }: Props) {
	return (
		<div role="status" className="flex w-full flex-col items-center gap-3.5 pt-5 pb-2.5 text-center">
			<div className="thanks-flower">
				<Bloom className="sway size-[72px]" />
			</div>
			<p className="thanks-title relative m-0 font-hand text-[40px] leading-[1.1] text-balance text-rose">
				{title}
				<Perch />
			</p>
			<p className="thanks-rest m-0 max-w-[470px] text-balance">{body}</p>
			{children}
			{coming && (
				<div className="thanks-rest mt-3">
					<AddToCalendar text={rsvp.calendar} />
				</div>
			)}
		</div>
	)
}
