import type { RsvpForm as Form } from '../../hooks/useRsvpForm'
import { ANSWERS, SIDES } from '../../lib/rsvp'
import { CompanionFields } from '../molecules/CompanionFields'
import { EmailField } from '../molecules/EmailField'
import { PickGroup } from '../molecules/PickGroup'
import { SeatStepper } from '../molecules/SeatStepper'
import { SubmitButton } from '../molecules/SubmitButton'
import { TextField } from '../molecules/TextField'

/**
 * The seat counter and a name field for each extra seat, for a guest who may bring others.
 * @param form State and actions from useRsvpForm.
 */
function PartyFields({ form }: { form: Form }) {
	return (
		<>
			<SeatStepper label="Seats to reserve, including you" value={form.reply.seats} max={form.guest.seats} onChange={form.setSeats} />
			<CompanionFields names={form.reply.companions} onChange={form.setCompanion} />
		</>
	)
}

/**
 * The second step of replying: the answer, who is coming, and how to reach the guest.
 * @param form State and actions from useRsvpForm.
 */
export function RsvpForm({ form }: { form: Form }) {
	const { reply, guest, complete, set, status, error } = form
	const bringsOthers = reply.answer === 'yes' && guest.seats > 1
	return (
		<form onSubmit={form.submit} noValidate className="step-in flex flex-col gap-7">
			<PickGroup legend="Will you attend?" name="answer" options={ANSWERS} value={reply.answer} onChange={(v) => set('answer', v)} />
			{bringsOthers && <PartyFields form={form} />}
			<PickGroup legend="I'm a guest of the" name="side" options={SIDES} value={reply.side} onChange={(v) => set('side', v)} />
			<EmailField value={reply.email} onChange={(v) => set('email', v)} />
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
			<SubmitButton ready={complete} busy={status === 'sending'} hint="fill in every field to send, the note is optional" hintId="send-hint">
				{status === 'sending' ? 'Sending…' : 'Send my reply'}
			</SubmitButton>
		</form>
	)
}
