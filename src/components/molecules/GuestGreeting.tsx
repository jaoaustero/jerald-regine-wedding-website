import { useEffect, useRef } from 'react'
import type { Guest } from '../../lib/guests'
import { Button } from '../atoms/Button'

type Props = {
	guest: Guest
	/** Goes back to the name step. */
	onForget: () => void
}

/**
 * Says hello to the guest we found, by the name on the guest list, with the seats saved
 * for them and a way back if it is someone else's invitation.
 */
export function GuestGreeting({ guest, onForget }: Props) {
	const ref = useRef<HTMLParagraphElement>(null)
	const seats = guest.seats === 1 ? 'a seat' : `${guest.seats} seats`

	// Moves focus here when the greeting appears, so screen readers announce it.
	useEffect(() => ref.current?.focus(), [])

	return (
		<div className="step-in flex flex-col items-center text-center">
			<p ref={ref} tabIndex={-1} className="m-0 font-hand text-[34px] leading-tight text-rose outline-none">
				hi, {guest.name}!
			</p>
			<p className="m-0 text-sage">We've saved {seats} for you.</p>
			<Button variant="text" onClick={onForget} className="text-sm">
				Not you? Change the name
			</Button>
		</div>
	)
}
