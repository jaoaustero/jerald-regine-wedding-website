import { Bloom } from '../atoms/Bloom'
import { CoupleNames } from '../atoms/CoupleNames'
import { WaxSeal } from './WaxSeal'

type Props = {
  couple: { first: string; second: string; monogram: string }
  /** Handwritten line on the letter inside. */
  note: string
  /** Loading progress from 0 to 100. */
  pct: number
}

/**
 * The letter tucked inside the envelope.
 */
function EnvelopeNote({ couple, note }: Pick<Props, 'couple' | 'note'>) {
  return (
    <div className="note absolute inset-[6%] z-[2] flex flex-col items-center gap-0.5 rounded-[3px] bg-paper pt-[6%] shadow-[0_0_0_1px_rgba(47,58,51,.08)]">
      <p className="m-0 font-hand text-[22px] leading-tight text-rose">{note}</p>
      <p className="m-0 font-serif text-[26px] leading-tight">
        <CoupleNames first={couple.first} second={couple.second} />
      </p>
      <Bloom className="size-[26px]" />
    </div>
  )
}

/**
 * A sealed envelope. Its parts carry the classes the opening animation moves:
 * the seal lifts, the flap opens, the letter rises, the envelope drops away.
 */
export function Envelope({ couple, note, pct }: Props) {
  return (
    <div className="relative mt-[60px] aspect-[3/2] w-[min(520px,82vw)]" style={{ perspective: 1400 }}>
      <div className="envp absolute inset-0 rounded-md bg-[#E6DAC6] shadow-[0_30px_44px_-22px_rgba(47,58,51,.4)]" />
      <EnvelopeNote couple={couple} note={note} />
      <div className="envp absolute inset-0 z-[3] rounded-md bg-[#FBF6EE]" style={{ clipPath: 'polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%)' }} />
      <svg aria-hidden="true" viewBox="0 0 300 200" preserveAspectRatio="none" className="envp absolute inset-0 z-[3] size-full">
        <path d="M2 198 C 50 150, 96 122, 138 100 M298 198 C 250 152, 204 120, 162 100" fill="none" stroke="#D9CBB4" strokeWidth="1.2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="flap absolute inset-x-0 top-0 h-[62%] bg-[#F3EADB]" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} />
      <WaxSeal monogram={couple.monogram} pct={pct} label={`${couple.first} and ${couple.second} monogram`} />
    </div>
  )
}
