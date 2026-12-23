import location from '../content/location.json'
import site from '../content/site.json'

/** Where the calendar file is, from the start of the site's address. vite.config.ts makes it. */
export const CALENDAR_FILE = 'wedding.ics'

const { church, reception } = location
const { starts, ends } = site.wedding

/** What guests find in their calendar. */
const EVENT = {
	title: site.meta.title,
	place: `${church.name}, ${church.address}`,
	details: `Ceremony at ${church.time}, ${church.name}, ${church.address}\nReception at ${reception.time}, ${reception.name}, ${reception.address}`,
}

/**
 * Writes a moment the way calendars do, such as "20270908T061500Z". The Z stands for UTC, so
 * the time is right wherever the guest is.
 */
function stamp(moment: string | number): string {
	return new Date(moment).toISOString().replace(/[-:]|\.\d+/g, '')
}

/**
 * Puts a backslash before the characters that mean something else in a calendar file.
 */
function escape(text: string): string {
	return text.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n')
}

/**
 * Makes the link that opens Google Calendar with the wedding filled in, ready to be saved.
 */
export function googleCalendarLink(): string {
	const event = { action: 'TEMPLATE', text: EVENT.title, dates: `${stamp(starts)}/${stamp(ends)}`, location: EVENT.place, details: EVENT.details }
	return `https://calendar.google.com/calendar/render?${new URLSearchParams(event)}`
}

/**
 * Writes the wedding as a calendar file, which Apple Calendar, Outlook and most others can open.
 * Its lines may not be long, so longer ones go on in the next line, after a space.
 */
export function calendarFile(): string {
	const lines = [
		'BEGIN:VCALENDAR',
		'VERSION:2.0',
		'PRODID:-//Wedding website//EN',
		'METHOD:PUBLISH',
		'BEGIN:VEVENT',
		`UID:wedding@${site.couple.first}-${site.couple.second}`,
		`DTSTAMP:${stamp(Date.now())}`,
		`DTSTART:${stamp(starts)}`,
		`DTEND:${stamp(ends)}`,
		`SUMMARY:${escape(EVENT.title)}`,
		`LOCATION:${escape(EVENT.place)}`,
		`DESCRIPTION:${escape(EVENT.details)}`,
		'END:VEVENT',
		'END:VCALENDAR',
	]
	return lines.map((line) => line.replace(/.{60}(?=.)/g, '$&\r\n ') + '\r\n').join('')
}

/**
 * Writes part of the wedding's date, as it is in Manila.
 */
function write(options: Intl.DateTimeFormatOptions): string {
	return new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'Asia/Manila' }).format(new Date(starts))
}

/**
 * Writes out the day of the wedding, such as "Wednesday, 8 September 2027".
 */
export function weddingDay(): string {
	return `${write({ weekday: 'long' })}, ${write({ day: 'numeric', month: 'long', year: 'numeric' })}`
}

/**
 * Writes the wedding's date for a postmark: "8 Sept", with "2027" below it.
 */
export function postmarkDate(): { day: string; year: string } {
	return { day: write({ day: 'numeric', month: 'short' }), year: write({ year: 'numeric' }) }
}
