import { useState, type FormEvent } from 'react'
import { findGuest, type Guest } from '../lib/guests'
import { nameParts } from '../lib/names'

/**
 * The first step of replying: finds the guest's invitation from the name they write.
 * @returns The typed name, the guest found, whether the last search missed, and the actions the name step needs.
 */
export function useGuestLookup() {
	const [name, setTyped] = useState('')
	const [guest, setGuest] = useState<Guest>()
	const [missed, setMissed] = useState(false)
	const [retry, setRetry] = useState(false)
	/** Whether the name has a first and a last name, so it is worth looking up. */
	const ready = !!nameParts(name)

	/** Changes the typed name and clears the last "not found" note. */
	const setName = (value: string) => {
		setTyped(value)
		setMissed(false)
	}

	/** Looks the typed name up in the guest list. */
	const find = (e: FormEvent) => {
		e.preventDefault()
		if (!ready) return
		const match = findGuest(name)
		setGuest(match)
		setMissed(!match)
	}

	/** Goes back to the name step, for when the invitation found is someone else's. */
	const forget = () => {
		setGuest(undefined)
		setRetry(true)
	}

	return { name, guest, missed, retry, ready, setName, find, forget }
}

export type GuestLookup = ReturnType<typeof useGuestLookup>
