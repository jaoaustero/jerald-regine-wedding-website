import type { Ref } from 'react'
import { useSettle } from '../../hooks/useSettle'
import { Bloom } from '../atoms/Bloom'
import { Butterfly } from '../atoms/Butterfly'
import { CoupleNames } from '../atoms/CoupleNames'
import { EnvelopeFlap } from '../atoms/EnvelopeFlap'
import { EnvelopePocket } from '../atoms/EnvelopePocket'
import { Lining } from '../atoms/Lining'
import { SealSparkles } from '../atoms/SealSparkles'
import { Bouquet } from './Bouquet'
import { WaxSeal } from './WaxSeal'

/** The butterfly flutters in once loading passes this many percent, when the first flower is out. */
const BUTTERFLY_AT = 55

type Props = {
	couple: { first: string; second: string; monogram: string }
	/** Handwritten line on the letter inside. */
	note: string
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
 * The letter tucked inside the envelope. On phones the names get the same room,
 * relative to their size, as in the hero title (54px), so both wrap alike.
 */
function EnvelopeNote({ couple, note, letterRef }: Pick<Props, 'couple' | 'note' | 'letterRef'>) {
	return (
		<div
			ref={letterRef}
			className="note absolute inset-[6%] z-[2] flex flex-col items-center gap-0.5 rounded-[3px] bg-paper pt-[6%] shadow-[0_0_0_1px_rgba(47,58,51,.08)]"
		>
			<p className="note-extra m-0 font-hand text-[22px] leading-tight text-rose">{note}</p>
			<p className="m-0 flex flex-wrap justify-center gap-x-[.22em] font-serif text-[26px] leading-[1.1] max-sm:max-w-[calc((100vw-48px)*26/54)]">
				<CoupleNames first={couple.first} second={couple.second} />
			</p>
			<Bloom className="note-extra size-[26px]" />
		</div>
	)
}

/**
 * A sealed envelope with flowers tucked behind it and a butterfly for company. Its
 * parts carry the classes the opening animation moves: the seal lifts, the flap
 * opens, the letter rises, the envelope and its flowers drop away.
 */
export function Envelope({ couple, note, pct, settled, letterRef, onOpen }: Props) {
	const envRef = useSettle<HTMLDivElement>(settled)
	return (
		<div ref={envRef} className="env relative aspect-[3/2]" style={{ perspective: 1400 }}>
			<Bouquet pct={pct} />
			<div className="envp absolute inset-0 overflow-hidden rounded-md bg-[#E6DAC6] shadow-[0_30px_44px_-22px_rgba(47,58,51,.4)]">
				<Lining box="0 0 300 200" d="M0 0 H300 V200 H0 Z" />
			</div>
			<EnvelopeNote couple={couple} note={note} letterRef={letterRef} />
			<EnvelopePocket />
			<EnvelopeFlap />
			<WaxSeal monogram={couple.monogram} pct={pct} label={`Open the invitation from ${couple.first} and ${couple.second}`} onOpen={onOpen} />
			<SealSparkles />
			<Butterfly here={pct >= BUTTERFLY_AT} />
		</div>
	)
}
