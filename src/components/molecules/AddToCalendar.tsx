import { useState } from 'react'
import { asset } from '../../lib/asset'
import { CALENDAR_FILE, googleCalendarLink } from '../../lib/calendar'
import { Button } from '../atoms/Button'

/** The words on the button, and on the two links it brings out. */
export type CalendarText = { button: string; google: string; file: string }

const LINK = 'inline-flex min-h-11 items-center underline'

/**
 * A button that brings out two ways to save the wedding in a calendar: a link to Google Calendar,
 * and a file for the others. On an iPhone the file opens straight in Calendar.
 */
export function AddToCalendar({ text }: { text: CalendarText }) {
	const [open, setOpen] = useState(false)
	return (
		<div className="relative flex flex-col items-center gap-1.5">
			<Button aria-expanded={open} onClick={() => setOpen(!open)}>
				{text.button}
			</Button>
			{open && (
				<ul className="step-in m-0 flex list-none flex-col items-center p-0 font-hand text-2xl leading-tight sm:absolute sm:top-full sm:w-max sm:pt-1.5">
					<li>
						<a href={googleCalendarLink()} target="_blank" rel="noreferrer" className={LINK}>
							{text.google}
						</a>
					</li>
					<li>
						<a href={asset(CALENDAR_FILE)} className={LINK}>
							{text.file}
						</a>
					</li>
				</ul>
			)}
		</div>
	)
}
