import { rsvp } from '../../content'
import type { RsvpForm as Form } from '../../hooks/useRsvpForm'
import { ANSWERS, SIDES } from '../../lib/rsvp'
import { Button } from '../atoms/Button'
import { PickGroup } from '../molecules/PickGroup'
import { SeatStepper } from '../molecules/SeatStepper'
import { TextField } from '../molecules/TextField'

/**
 * The reply form's fields and send button.
 * @param form State and actions from useRsvpForm.
 */
export function RsvpForm({ form }: { form: Form }) {
	const { reply, set, status, error } = form
	return (
		<form onSubmit={form.submit} noValidate className="flex flex-col gap-7">
			<TextField
				label="Your full name"
				name="name"
				autoComplete="name"
				placeholder="write your name here"
				value={reply.name}
				onChange={(v) => set('name', v)}
			/>
			<TextField
				label="Your email"
				name="email"
				type="email"
				autoComplete="email"
				placeholder="where we can reach you"
				value={reply.email}
				onChange={(v) => set('email', v)}
				line={1}
			/>
			<PickGroup legend="I'm a guest of the" name="side" options={SIDES} value={reply.side} onChange={(v) => set('side', v)} />
			<PickGroup legend="Will you attend?" name="answer" options={ANSWERS} value={reply.answer} onChange={(v) => set('answer', v)} />
			<SeatStepper label="Seats to reserve, including you" value={reply.seats} max={rsvp.maxSeats} onChange={(v) => set('seats', v)} />
			<TextField
				label="A note for the couple, or food allergies"
				name="note"
				placeholder="write us a little something"
				value={reply.note}
				onChange={(v) => set('note', v)}
				multiline
				line={2}
			/>
			{error && (
				<p role="alert" className="m-0 text-center text-rose-deep">
					{error}
				</p>
			)}
			<Button type="submit" disabled={status === 'sending'} className="self-center">
				{status === 'sending' ? 'Sending…' : 'Send my reply'}
			</Button>
		</form>
	)
}
