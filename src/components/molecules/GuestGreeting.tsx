import { useEffect, useRef } from 'react'
import { useGuestLookup } from '../../context/GuestLookup'
import { useInView } from '../../hooks/useInView'
import { seatsSaved, type Guest } from '../../lib/guests'
import { Button } from '../atoms/Button'

/**
 * Says hello to the guest we found, by the name on the guest list, with the seats saved
 * for them and a way back if it is someone else's invitation. Their name is highlighted
 * once they can see it.
 */
export function GuestGreeting({ guest }: { guest: Guest }) {
	const { place, forget } = useGuestLookup()
	const [ref, inView] = useInView<HTMLDivElement>(1)
	const helloRef = useRef<HTMLParagraphElement>(null)

	// When the name was looked up on this card, focus moves here, so screen readers announce it.
	useEffect(() => {
		if (place === 'card') helloRef.current?.focus()
	}, [place])

	return (
		<div ref={ref} className={`stage step-in flex flex-col items-center text-center ${inView ? 'on' : ''}`}>
			<p ref={helloRef} tabIndex={-1} className="m-0 font-hand text-[34px] leading-tight text-rose-deep outline-none">
				<span className="marker hello-marker box-decoration-clone px-1.5">hi, {guest.name}!</span>
			</p>
			<p className="mt-0.5 mb-0 text-sage">We've saved {seatsSaved(guest)} for you.</p>
			<Button variant="text" onClick={() => forget('card')} className="text-sm">
				Not you? Change the name
			</Button>
		</div>
	)
}
