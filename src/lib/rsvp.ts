import { rsvp } from '../content'

export type Reply = {
  name: string
  email: string
  side: string
  answer: string
  seats: number
  note: string
}

export const EMPTY_REPLY: Reply = { name: '', email: '', side: '', answer: '', seats: 1, note: '' }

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
 * Checks a reply before sending.
 * @returns A message for the guest, or an empty string when the reply is complete.
 */
export function replyProblem(reply: Reply): string {
  if (!reply.name.trim()) return 'Please write your name.'
  if (!/^\S+@\S+\.\S+$/.test(reply.email.trim())) return 'Please write an email address we can reach you at.'
  if (!reply.answer) return 'Please let us know if you can attend.'
  return ''
}

/**
 * Turns the form's values into the fields that get sent.
 */
function toFields(reply: Reply) {
  return {
    name: reply.name.trim(),
    email: reply.email.trim(),
    guestOf: SIDES.find((s) => s.value === reply.side)?.label ?? 'Not said',
    attending: ANSWERS.find((a) => a.value === reply.answer)?.label ?? '',
    seats: reply.answer === 'yes' ? reply.seats : 0,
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
    `Seats: ${fields.seats}`,
    `Note: ${fields.note || '-'}`,
  ].join('\n')
  const subject = `RSVP: ${fields.name}, ${fields.attending.toLowerCase()}`
  window.location.href = `mailto:${rsvp.fallbackEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * Sends a reply the way rsvp.json says to: a form service, or the guest's email app.
 * @returns "sent" when a service took it, "mailed" when an email draft was opened.
 * @throws With a message for the guest when it could not be sent.
 */
export async function sendReply(reply: Reply): Promise<'sent' | 'mailed'> {
  const fields = toFields(reply)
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
