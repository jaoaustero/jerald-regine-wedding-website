import { useEffect, useRef, useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { useGuestLookup } from '../context/GuestLookup'

/**
 * What is happening to the envelope. The guest writes their name on it ("write") and we look it up
 * ("look"). If it is on the list the dragonfly brings the stamp ("bring") and the envelope says they
 * are invited, while it counts down ("stamped"); if not, they can try again ("lost"). It ends with
 * its seal up ("turned").
 */
export type AddressStep = 'write' | 'look' | 'bring' | 'stamped' | 'lost' | 'turned'

/** How many seconds are counted down before the envelope of a guest we found turns over. */
export const COUNT_FROM = 3

/** The steps that go on by themselves, and after how long, in ms. "bring" is as long as the flight in index.css. */
const LASTS: Partial<Record<AddressStep, number>> = { look: 1100, bring: 1150, stamped: COUNT_FROM * 1000 }

/**
 * Names the step that follows one that goes on by itself.
 * @param found Whether the name is on the guest list.
 */
function stepAfter(step: AddressStep, found: boolean): AddressStep {
	if (step === 'look') return found ? 'bring' : 'lost'
	return step === 'bring' ? 'stamped' : 'turned'
}

/**
 * Lets the guest write their name on the envelope, looks it up in the guest list, and turns the
 * envelope over once that is done. A guest we know already, as when the envelope is opened again,
 * gets their stamp straight away.
 * @param loaded Whether the site has loaded, which is when the guest is asked for their name.
 * @returns The current step, whether to ask for the name yet, whether only half a name was given,
 * a ref for the name field, and the actions the envelope needs.
 */
export function useAddress(loaded: boolean) {
	const lookup = useGuestLookup()
	const [step, setStep] = useState<AddressStep>(lookup.guest ? 'look' : 'write')
	const [begun, setBegun] = useState(false)
	const [half, setHalf] = useState(false)
	const inputRef = useRef<HTMLInputElement>(null)
	const { guest, setName } = lookup
	const asking = step === 'write' && (loaded || begun)

	useEffect(() => {
		const ms = LASTS[step]
		if (!ms) return
		const timer = window.setTimeout(() => {
			// The dragonfly brings the name as it is on the guest list, along with the stamp.
			if (guest) setName(guest.name)
			setStep(stepAfter(step, !!guest))
		}, ms)
		return () => window.clearTimeout(timer)
	}, [step, guest, setName])

	// With a real keyboard at hand guests can type straight away. On a phone this would bring up the
	// keys before they have had a look at the envelope.
	useEffect(() => {
		if (asking && window.matchMedia('(pointer: fine)').matches) inputRef.current?.focus({ preventScroll: true })
	}, [asking])

	/** The guest puts their pen to the envelope, which they may do before the site has loaded or to correct a name we can't find. */
	const begin = () => {
		setBegun(true)
		if (step === 'lost') setStep('write')
	}

	/** Looks up the name the guest wrote, and puts a phone's keyboard away so all of the envelope shows. */
	const find = (e: FormEvent) => {
		e.preventDefault()
		if (step !== 'write') return
		setHalf(!lookup.ready)
		if (!lookup.ready) return inputRef.current?.focus({ preventScroll: true })
		inputRef.current?.blur()
		lookup.find('envelope')
		setStep('look')
	}

	/** Goes back to writing. The field is made ready first, as phones only open their keyboard during the press. */
	const rewrite = () => {
		flushSync(() => {
			lookup.forget('envelope')
			setBegun(true)
			setStep('write')
		})
		inputRef.current?.focus({ preventScroll: true })
		inputRef.current?.select()
	}

	/** Turns the envelope over without a name. */
	const skip = () => setStep('turned')

	return { step, asking, half: half && !lookup.ready, lookup, inputRef, begin, find, rewrite, skip }
}

export type Address = ReturnType<typeof useAddress>
