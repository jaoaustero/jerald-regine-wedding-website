import type { GuestLookup } from '../../hooks/useGuestLookup'
import { SubmitButton } from '../molecules/SubmitButton'
import { TextField } from '../molecules/TextField'

/**
 * The first step of replying: the guest writes their name so we can find their invitation.
 * @param lookup State and actions from useGuestLookup.
 */
export function RsvpLookup({ lookup }: { lookup: GuestLookup }) {
	return (
		<form onSubmit={lookup.find} noValidate className="step-in flex flex-col gap-7">
			<p className="m-0 text-center text-sage">Start with your name and we'll find your invitation.</p>
			<TextField
				label="Your full name"
				name="name"
				autoComplete="name"
				placeholder="as written on your invitation"
				value={lookup.name}
				onChange={lookup.setName}
				hint={lookup.missed ? 'name not found, check your invitation' : undefined}
				warn
				autoFocus={lookup.retry}
			/>
			<SubmitButton ready={lookup.ready} hint="write your first and last name" hintId="find-hint">
				Find my invitation
			</SubmitButton>
		</form>
	)
}
