import type { Ref } from 'react'
import { Bloom } from '../atoms/Bloom'
import { CoupleNames } from '../atoms/CoupleNames'
import { EnvelopeFlap } from '../atoms/EnvelopeFlap'
import { EnvelopePocket } from '../atoms/EnvelopePocket'
import { Lining } from '../atoms/Lining'
import { SealSparkles } from '../atoms/SealSparkles'
import { WaxSeal } from './WaxSeal'

type Props = {
	couple: { first: string; second: string; monogram: string }
	/** Handwritten line on the letter inside. */
	note: string
	/** Whether this side is up. Until then nothing on it can be reached. */
	up: boolean
	/** Loading progress from 0 to 100, which fills the seal's ring. */
	pct: number
	/** Points at the letter inside, which unfolds into the hero. */
	letterRef: Ref<HTMLDivElement>
	/** Opens the envelope; given once the seal can be pressed. */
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
 * The back of the envelope, held shut by a wax seal, with the letter inside. Its parts carry the
 * classes the opening animation moves: the seal lifts, the flap opens, the letter rises and the
 * rest drops away.
 */
export function SealSide({ couple, note, up, pct, letterRef, onOpen }: Props) {
	return (
		<div className="side side-seal" inert={!up}>
			<div className="envp absolute inset-0 overflow-hidden rounded-md bg-[#E6DAC6] shadow-[0_30px_44px_-22px_rgba(47,58,51,.4)]">
				<Lining box="0 0 300 200" d="M0 0 H300 V200 H0 Z" />
			</div>
			<EnvelopeNote couple={couple} note={note} letterRef={letterRef} />
			<EnvelopePocket />
			<EnvelopeFlap />
			<WaxSeal monogram={couple.monogram} pct={pct} label={`Open the invitation from ${couple.first} and ${couple.second}`} onOpen={onOpen} />
			<SealSparkles />
		</div>
	)
}
