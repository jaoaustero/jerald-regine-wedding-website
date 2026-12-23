import { rsvp } from '../content'
import type { Guest } from './guests'

/**
 * Whether replies are only pretended to be sent. That is so everywhere, the site guests visit included, while
 * "pretend" is on in rsvp.json, and on your own copy ("npm run dev") until rsvp.json says where replies go.
 */
const PRETENDS = rsvp.pretend || (import.meta.env.DEV && !rsvp.endpoint && !rsvp.fallbackEmail)

export type Reply = {
	email: string
	side: string
	answer: string
	seats: number
	/** Full names of the people coming with the guest, one per extra seat. */
	companions: string[]
	note: string
}

export const EMPTY_REPLY: Reply = { email: '', side: '', answer: '', seats: 1, companions: [], note: '' }

export const SIDES = [
	{ value: 'groom', label: 'Groom' },
	{ value: 'bride', label: 'Bride' },
	{ value: 'both', label: 'Both' },
]

export const ANSWERS = [
	{ value: 'yes', label: 'Joyfully accepts' },
	{ value: 'no', label: 'Regretfully declines' },
]

/**
 * Tells whether text looks like an email address: something, an @, a domain and an ending such as ".com".
 * @param text What the guest wrote.
 */
export function isEmail(text: string): boolean {
	return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text.trim())
}

/**
 * Checks a reply before sending, in the order the form asks.
 * @returns A message for the guest, or an empty string when the reply is complete.
 */
export function replyProblem(reply: Reply): string {
	if (!reply.answer) return 'Please let us know if you can attend.'
	if (reply.answer === 'yes' && reply.companions.some((c) => !c.trim())) return 'Please write the full name of everyone coming with you.'
	if (!reply.side) return 'Please tell us whose guest you are.'
	if (!isEmail(reply.email)) return 'Please write an email address we can reach you at.'
	return ''
}

/**
 * Turns the form's values into the fields that get sent.
 * @param reply The guest's answers.
 * @param guest Who is replying, as written on the guest list.
 */
function toFields(reply: Reply, guest: Guest) {
	const attending = reply.answer === 'yes'
	return {
		name: guest.name,
		email: reply.email.trim(),
		guestOf: SIDES.find((s) => s.value === reply.side)?.label ?? '',
		attending: ANSWERS.find((a) => a.value === reply.answer)?.label ?? '',
		seats: attending ? reply.seats : 0,
		/** How many seats the guest list saved for this guest. */
		seatsSaved: guest.seats,
		companions: attending ? reply.companions.map((c) => c.trim()) : [],
		note: reply.note.trim(),
	}
}

/**
 * Posts a reply to the form service set in rsvp.json.
 * @throws When the service does not accept it.
 */
async function postReply(fields: ReturnType<typeof toFields>): Promise<void> {
	const res = await fetch(rsvp.endpoint, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
		body: JSON.stringify({ ...rsvp.extraFields, ...fields }),
	})
	if (!res.ok) throw new Error("We couldn't send your reply just now. Please try again in a moment.")
}

/**
 * Opens the guest's email app with the reply written out, addressed to the couple.
 */
function mailReply(fields: ReturnType<typeof toFields>): void {
	const body = [
		`Name: ${fields.name}`,
		`Email: ${fields.email}`,
		`Guest of the: ${fields.guestOf}`,
		`Attending: ${fields.attending}`,
		`Seats: ${fields.seats}/${fields.seatsSaved}`,
		`Coming with: ${fields.companions.join(', ') || '-'}`,
		`Note: ${fields.note || '-'}`,
	].join('\n')
	const subject = `RSVP: ${fields.name}, ${fields.attending.toLowerCase()}`
	window.location.href = `mailto:${rsvp.fallbackEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * Takes about as long as sending a reply would, but sends nothing. Shows what would have been sent in the browser's console.
 */
async function pretendToSend(fields: ReturnType<typeof toFields>): Promise<void> {
	console.info('A pretend reply, nothing was sent:', fields)
	await new Promise((done) => setTimeout(done, 900))
}

/**
 * Sends a reply the way rsvp.json says to: a form service, or the guest's email app.
 * @param reply The guest's answers.
 * @param guest Who is replying, as written on the guest list.
 * @returns "sent" when a service took it, or was pretended to, "mailed" when an email draft was opened.
 * @throws With a message for the guest when it could not be sent.
 */
export async function sendReply(reply: Reply, guest: Guest): Promise<'sent' | 'mailed'> {
	const fields = toFields(reply, guest)
	if (PRETENDS) {
		await pretendToSend(fields)
		return 'sent'
	}
	if (rsvp.endpoint) {
		try {
			await postReply(fields)
		} catch {
			throw new Error("We couldn't send your reply just now. Please try again in a moment.")
		}
		return 'sent'
	}
	if (rsvp.fallbackEmail) {
		mailReply(fields)
		return 'mailed'
	}
	throw new Error('This form is not connected yet. Set "endpoint" or "fallbackEmail" in src/content/rsvp.json.')
}
