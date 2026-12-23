import { useTearOff } from '../../hooks/useTearOff'
import { daysUntil } from '../../lib/countdown'
import { TAPE_COLORS } from '../../lib/palette'
import { CalendarPage, calendarWords, type CalendarText } from '../atoms/CalendarPage'
import { Tape } from '../atoms/Tape'

type Props = {
	/** When the wedding starts, as written in site.json. */
	starts: string
	text: CalendarText
	/** Whether the hero is in, which is when the calendar shows up. */
	entered: boolean
	/** Position classes. The calendar's size follows its font size. */
	className?: string
}

/**
 * A calendar that counts the days to the wedding. Every opening of the envelope finds it on
 * yesterday's page, which tears off a few seconds later to show how many days are really left.
 * Pressing it tears that page off again.
 */
export function TearOffCalendar({ starts, text, entered, className = '' }: Props) {
	const days = daysUntil(starts)
	const { page, tear, onAnimationEnd } = useTearOff(entered)
	const label = days > 0 ? `${days} ${calendarWords(days, text)}` : calendarWords(days, text)
	return (
		<button type="button" aria-label={label} onClick={tear} onAnimationEnd={onAnimationEnd} className={`calendar border-0 bg-transparent p-0 ${className}`}>
			<CalendarPage days={days} text={text} />
			{days >= 0 && page !== 'gone' && <CalendarPage days={days + 1} text={text} className={page} />}
			<Tape fluid={0.6} color={TAPE_COLORS[1]} />
		</button>
	)
}
