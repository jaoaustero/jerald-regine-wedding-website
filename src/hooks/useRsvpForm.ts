import { useState, type FormEvent } from 'react'
import type { Guest } from '../lib/guests'
import { EMPTY_REPLY, replyProblem, sendReply, type Reply } from '../lib/rsvp'

export type RsvpStatus = 'idle' | 'sending' | 'sent' | 'mailed'

/**
 * Sets the number of seats, keeping one companion name per seat after the guest's own.
 * @param reply The reply to change.
 * @param seats The new number of seats, at least 1.
 */
function withSeats(reply: Reply, seats: number): Reply {
	const companions = Array.from({ length: seats - 1 }, (_, i) => reply.companions[i] ?? '')
	return { ...reply, seats, companions }
}

/**
 * Holds the reply of a guest found on the guest list, and sends it.
 * @param guest The guest who is replying.
 * @param onSent Called with the reply once a form service has taken it.
 * @returns The reply so far, whether it is complete, its status and error, and the actions the form needs.
 */
export function useRsvpForm(guest: Guest, onSent: (reply: Reply) => void) {
	const [reply, setReply] = useState<Reply>(EMPTY_REPLY)
	const [status, setStatus] = useState<RsvpStatus>('idle')
	const [error, setError] = useState('')
	/** Whether every required field is filled in, so the reply can be sent. */
	const complete = !replyProblem(reply)

	/** Changes one field of the reply. */
	const set = <K extends keyof Reply>(field: K, value: Reply[K]) => setReply((r) => ({ ...r, [field]: value }))

	/** Changes how many seats to reserve, within the guest's limit. */
	const setSeats = (seats: number) => setReply((r) => withSeats(r, Math.max(1, Math.min(seats, guest.seats))))

	/** Changes the name of one person coming with the guest. */
	const setCompanion = (index: number, name: string) => setReply((r) => ({ ...r, companions: r.companions.map((c, i) => (i === index ? name : c)) }))

	/** Checks the reply and sends it, showing a message if something is wrong. */
	const submit = async (e: FormEvent) => {
		e.preventDefault()
		const problem = replyProblem(reply)
		setError(problem)
		if (problem) return
		setStatus('sending')
		try {
			const result = await sendReply(reply, guest)
			setStatus(result)
			if (result === 'sent') onSent(reply)
		} catch (err) {
			setStatus('idle')
			setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
		}
	}

	/** Goes back to the form, for a reply that is still waiting in the guest's email app. */
	const edit = () => setStatus('idle')

	return { reply, guest, complete, status, error, set, setSeats, setCompanion, submit, edit }
}

export type RsvpForm = ReturnType<typeof useRsvpForm>
