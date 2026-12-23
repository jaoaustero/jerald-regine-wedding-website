import type { Ref } from 'react'
import type { Address } from '../../hooks/useAddress'
import { useSettle } from '../../hooks/useSettle'
import { Butterfly } from '../atoms/Butterfly'
import { AddressSide, type AddressSideText } from './AddressSide'
import { Bouquet } from './Bouquet'
import { SealSide } from './SealSide'
import { StampCourier } from './StampCourier'

/** The butterfly flutters in once loading passes this many percent, when the first flower is out. */
const BUTTERFLY_AT = 55

type Props = {
	couple: { first: string; second: string; monogram: string }
	/** Handwritten line on the letter inside. */
	note: string
	/** Who the envelope is for, and what is happening to it. */
	address: Address
	/** What is written on the front of the envelope, and what the dragonfly says. */
	text: AddressSideText & { keep: string }
	/** Loading progress from 0 to 100; fills the seal's ring, grows the flowers and calls the butterfly in. */
	pct: number
	/** Whether the envelope has stopped floating, which it must before it opens. */
	settled: boolean
	/** Points at the letter inside, which unfolds into the hero. */
	letterRef: Ref<HTMLDivElement>
	/** Opens the envelope; given once loading has finished, so the seal can be pressed. */
	onOpen?: () => void
}

/**
 * An envelope with flowers tucked behind it and a butterfly for company. It shows its front first,
 * where the guest writes their name, then turns over to the wax seal that opens it.
 */
export function Envelope({ couple, note, address, text, pct, settled, letterRef, onOpen }: Props) {
	const envRef = useSettle<HTMLDivElement>(settled)
	const { step } = address
	const turned = step === 'turned'
	const monogram = couple.monogram.replace('&', ' & ')
	return (
		<div ref={envRef} className={`env relative aspect-[3/2] ${turned ? 'turned' : ''}`}>
			<div className="tucked-in absolute inset-0">
				<Bouquet pct={pct} />
			</div>
			<div className={`sides absolute inset-0 ${step === 'stamped' ? 'stamped' : ''}`}>
				<AddressSide address={address} text={text} monogram={monogram} />
				<SealSide couple={couple} note={note} up={turned} pct={pct} letterRef={letterRef} onOpen={onOpen} />
			</div>
			<StampCourier step={step} monogram={monogram} keep={text.keep} />
			<Butterfly here={pct >= BUTTERFLY_AT} />
		</div>
	)
}
