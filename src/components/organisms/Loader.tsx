import type { Stage } from '../../hooks/useIntro'
import { TONES } from '../../lib/palette'
import { TornEdge } from '../atoms/TornEdge'
import { Envelope } from '../molecules/Envelope'

const STAGE_CLASS: Record<Stage, string> = {
  loading: '',
  seal: 's-seal',
  open: 's-seal s-open',
  out: 's-seal s-open s-out',
  peel: 's-seal s-open s-out s-peel',
  done: '',
}

type Props = {
  stage: Stage
  /** Loading progress from 0 to 100. */
  pct: number
  couple: { first: string; second: string; monogram: string }
  text: { note: string; caption: string }
}

/**
 * The opening screen: a sealed envelope that opens once everything has loaded,
 * then lifts away like a sheet of paper.
 */
export function Loader({ stage, pct, couple, text }: Props) {
  return (
    <div role="status" aria-label="Opening your invitation" className={`ld fixed inset-0 z-[100] bg-[#E9F0E6] drop-shadow-[0_8px_10px_rgba(47,58,51,.18)] ${STAGE_CLASS[stage]}`}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-11 overflow-hidden">
        <Envelope couple={couple} note={text.note} pct={pct} />
        <div className="ldt flex flex-col items-center gap-1 px-5 text-center">
          <p className="m-0 font-hand text-[28px] leading-tight">{text.caption}</p>
          <p className="m-0 text-[13px] font-medium tracking-[.2em] text-sage">{pct}%</p>
        </div>
      </div>
      <TornEdge color={TONES.green} seed={7} side="bottom" />
    </div>
  )
}
