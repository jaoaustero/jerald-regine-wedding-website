import { site } from '../../content'
import { useRsvpForm } from '../../hooks/useRsvpForm'
import type { Guest } from '../../lib/guests'
import type { Reply } from '../../lib/rsvp'
import { GuestGreeting } from '../molecules/GuestGreeting'
import { RsvpForm } from './RsvpForm'
import { RsvpThanks } from './RsvpThanks'

const { first, second } = site.couple

/** The words shown when the reply was handed to the guest's email app, where they still have to press send. */
const MAILED = { title: 'almost there', body: `Your reply is ready in your email app. Press send there and it will reach ${first} and ${second}.` }

type Props = {
	guest: Guest
	/** Goes back to the name step. */
	onForget: () => void
	/** Called with the reply once it is sent. */
	onSent: (reply: Reply) => void
}

/**
 * Everything on the card after the guest's name is found: a greeting and the reply form.
 */
export function RsvpReply({ guest, onForget, onSent }: Props) {
	const form = useRsvpForm(guest, onSent)
	if (form.status === 'mailed') return <RsvpThanks {...MAILED} coming={form.reply.answer === 'yes'} onEdit={form.edit} />
	return (
		<>
			<GuestGreeting guest={guest} onForget={onForget} />
			<RsvpForm form={form} />
		</>
	)
}
