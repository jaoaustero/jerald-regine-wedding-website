import type { FormEvent } from 'react'
import { useGuestLookup } from '../../context/GuestLookup'
import { SubmitButton } from '../molecules/SubmitButton'
import { TextField } from '../molecules/TextField'

/**
 * The first step of replying, for guests who opened the envelope without a name: they write it
 * here so we can find their invitation.
 */
export function RsvpLookup() {
	const { name, missed, ready, place, setName, find } = useGuestLookup()

	/** Looks the name up. */
	const submit = (e: FormEvent) => {
		e.preventDefault()
		if (ready) find('card')
	}

	return (
		<form onSubmit={submit} noValidate className="step-in flex flex-col gap-7">
			<p className="m-0 text-center text-sage">Start with your name and we'll find your invitation.</p>
			<TextField
				label="Your full name"
				name="name"
				autoComplete="name"
				placeholder="as written on your invitation"
				value={name}
				onChange={setName}
				hint={missed ? 'name not found, check your invitation' : undefined}
				warn
				autoFocus={place === 'card'}
			/>
			<SubmitButton ready={ready} hint="write your first and last name" hintId="find-hint">
				Find my invitation
			</SubmitButton>
		</form>
	)
}
