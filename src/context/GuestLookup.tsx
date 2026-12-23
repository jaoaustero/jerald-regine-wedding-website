import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { findGuest, type Guest } from '../lib/guests'
import { nameParts } from '../lib/names'

/** Where guests can write their name: on the opening envelope, or on the reply card. */
type Place = 'envelope' | 'card'

export type GuestLookup = {
	/** The name as the guest is writing it. */
	name: string
	/** The guest it belongs to, once found. */
	guest?: Guest
	/** Whether the last search found no one. */
	missed: boolean
	/** Whether the name has a first and a last name, so it is worth looking up. */
	ready: boolean
	/** Where the guest last looked a name up or went back to change it. Only that place moves the focus. */
	place?: Place
	/** Changes the name and clears the last "not found" note. */
	setName: (name: string) => void
	/** Looks the name up in the guest list. */
	find: (place: Place) => void
	/** Goes back to writing the name, for when the invitation found is someone else's. */
	forget: (place: Place) => void
}

const GuestLookupContext = createContext<GuestLookup>({ name: '', missed: false, ready: false, setName: () => {}, find: () => {}, forget: () => {} })

/**
 * Remembers who the guest is, so the RSVP already knows the name they wrote on the envelope.
 */
export function GuestLookupProvider({ children }: { children: ReactNode }) {
	const [name, setTyped] = useState('')
	const [guest, setGuest] = useState<Guest>()
	const [missed, setMissed] = useState(false)
	const [place, setPlace] = useState<Place>()
	const ready = !!nameParts(name)

	/** Changes the name and clears the last "not found" note. */
	const setName = useCallback((value: string) => {
		setTyped(value)
		setMissed(false)
	}, [])

	/** Looks the name up in the guest list. */
	const find = useCallback(
		(from: Place) => {
			const match = findGuest(name)
			setGuest(match)
			setMissed(!match)
			setPlace(from)
		},
		[name],
	)

	/** Goes back to writing the name. */
	const forget = useCallback((from: Place) => {
		setGuest(undefined)
		setMissed(false)
		setPlace(from)
	}, [])

	const value = useMemo(() => ({ name, guest, missed, ready, place, setName, find, forget }), [name, guest, missed, ready, place, setName, find, forget])
	return <GuestLookupContext.Provider value={value}>{children}</GuestLookupContext.Provider>
}

/**
 * Gives access to the name the guest wrote, who it belongs to, and the actions that look it up.
 */
export function useGuestLookup(): GuestLookup {
	return useContext(GuestLookupContext)
}
