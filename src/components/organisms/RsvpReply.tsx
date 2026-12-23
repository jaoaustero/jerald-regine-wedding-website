import { rsvp, site } from '../../content'
import { useRsvpForm } from '../../hooks/useRsvpForm'
import type { Guest } from '../../lib/guests'
import { GuestGreeting } from '../molecules/GuestGreeting'
import { RsvpForm } from './RsvpForm'
import { RsvpThanks } from './RsvpThanks'

/**
 * The words shown after a reply: a plain thank-you, or a nudge to press send
 * when the reply was handed to the guest's email app.
 * @param mailed Whether the reply went to the email app.
 */
function thanksText(mailed: boolean) {
	if (!mailed) return rsvp.thanks
	const { first, second } = site.couple
	return { title: 'almost there', body: `Your reply is ready in your email app. Press send there and it will reach ${first} and ${second}.` }
}

type Props = {
	guest: Guest
	/** Goes back to the name step. */
	onForget: () => void
}

/**
 * Everything after the guest's name is found: a greeting and the reply form, then a thank-you once it is sent.
 */
export function RsvpReply({ guest, onForget }: Props) {
	const form = useRsvpForm(guest)
	if (form.status === 'sent' || form.status === 'mailed') return <RsvpThanks {...thanksText(form.status === 'mailed')} onEdit={form.edit} />
	return (
		<>
			<GuestGreeting guest={guest} onForget={onForget} />
			<RsvpForm form={form} />
		</>
	)
}
