import { useEffect, useRef } from 'react'
import { useFontReady } from '../../hooks/useFontReady'
import { Wax } from '../atoms/Wax'

/** The monogram's font; the letters stay out of the wax until it has loaded. */
const MONOGRAM_FONT = 'italic 31px "Playfair Display Variable"'

type Props = {
	/** Letters pressed into the wax. */
	monogram: string
	/** Loading progress from 0 to 100; fills the ring around the seal. */
	pct: number
	/** What pressing the seal does, read out by screen readers. */
	label: string
	/** Opens the envelope; given once loading has finished, which makes the seal pressable. */
	onOpen?: () => void
}

/**
 * A wax seal with a monogram and a ring that fills as the site loads. Once it has
 * loaded, the seal beckons and opens the envelope when pressed.
 */
export function WaxSeal({ monogram, pct, label, onOpen }: Props) {
	const pressed = useFontReady(MONOGRAM_FONT)
	const ready = !!onOpen
	const ref = useRef<HTMLButtonElement>(null)

	// The field guests wrote their name in is out of sight by now, so those on a keyboard go on from here.
	useEffect(() => {
		if (ready && document.activeElement === document.body) ref.current?.focus({ preventScroll: true })
	}, [ready])

	return (
		<button
			ref={ref}
			type="button"
			aria-label={label}
			disabled={!ready}
			onClick={onOpen}
			className={`seal absolute top-[60%] left-1/2 z-[5] aspect-square w-[24%] rounded-full border-0 bg-transparent p-0 disabled:cursor-[inherit] ${ready ? 'seal-ready cursor-pointer' : ''}`}
		>
			<svg aria-hidden="true" viewBox="0 0 100 100" className="absolute -inset-[16%] size-[132%] -rotate-90">
				<circle cx="50" cy="50" r="46" fill="none" stroke="#B4536B" strokeWidth="2" opacity=".16" />
				<circle
					cx="50"
					cy="50"
					r="46"
					fill="none"
					stroke="#B4536B"
					strokeWidth="2"
					strokeLinecap="round"
					style={{ strokeDasharray: 289, strokeDashoffset: 289 * (1 - pct / 100), transition: 'stroke-dashoffset .2s linear' }}
				/>
			</svg>
			<Wax monogram={monogram} pressed={pressed} />
		</button>
	)
}
