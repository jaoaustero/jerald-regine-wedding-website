/** The wedding date on the red strip, and the words under the number. */
export type CalendarText = { date: string; days: string; day: string; today: string; after: string }

const HEART = 'M0 9 C -10 1, -9 -8, -4 -8 C -1 -8, 0 -5, 0 -4 C 0 -5, 1 -8, 4 -8 C 9 -8, 10 1, 0 9 Z'

/**
 * Picks the words that go with a number of days.
 * @param days Days left; 0 is the wedding day, and less than 0 is after it.
 */
export function calendarWords(days: number, text: CalendarText): string {
	if (days < 0) return text.after
	if (days === 0) return text.today
	return days === 1 ? text.day : text.days
}

/**
 * One page of the tear-off calendar: the wedding date, and how many days are left.
 * From the wedding day on, a heart takes the number's place.
 */
export function CalendarPage({ days, text, className = '' }: { days: number; text: CalendarText; className?: string }) {
	return (
		<span className={`calendar-page absolute inset-0 flex flex-col items-center bg-card shadow-[0_0_0_1px_rgba(47,58,51,.14)] ${className}`}>
			<span className="flex h-[24%] w-full items-end justify-center bg-rose-deep pb-[.55em] text-[1.2em] leading-none font-medium tracking-[.14em] whitespace-nowrap text-card uppercase">
				{text.date}
			</span>
			<span className="flex grow items-center font-serif text-[6.4em] leading-none text-ink lining-nums">
				{days > 0 ? (
					days
				) : (
					<svg viewBox="-12 -11 24 23" className="w-[.8em]">
						<path d={HEART} fill="#F2B8C6" stroke="#2F3A33" strokeLinejoin="round" />
					</svg>
				)}
			</span>
			<span className="pb-[.5em] font-hand text-[2.3em] leading-none whitespace-nowrap text-rose-deep">{calendarWords(days, text)}</span>
		</span>
	)
}
