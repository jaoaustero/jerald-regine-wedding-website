import { useFontReady } from '../../hooks/useFontReady'
import { useTurns } from '../../hooks/useTurns'

/** How long each waiting line stays, in ms. */
const LINE_EVERY = 2400
/** The handwriting font; no line is written until it has loaded. */
const HAND = '500 28px "Caveat Variable"'

type Props = {
	/** Handwritten lines that take turns while the site loads. */
	waiting: string[]
	/** Handwritten line asking the guest to press the seal, once the site has loaded. */
	ready: string
	/** Handwritten line for when the envelope opens. */
	caption: string
	/** Loading progress from 0 to 100. */
	pct: number
	/** Whether the envelope has started opening. */
	opening: boolean
}

/**
 * The words under the envelope: a handwritten line that is rewritten every few
 * seconds, and how far the loading has got. The lines share one spot.
 */
export function LoaderCaption({ waiting, ready, caption, pct, opening }: Props) {
	const turn = useTurns(waiting.length, LINE_EVERY, pct < 100)
	const penReady = useFontReady(HAND)
	const current = pct < 100 ? turn : waiting.length + (opening ? 1 : 0)
	return (
		<div className="ldt grid justify-items-center gap-1 px-5 text-center">
			{[...waiting, ready, caption].map((line, i) => (
				<p
					key={i}
					aria-hidden={i !== current}
					className={`caption-line col-start-1 row-start-1 m-0 font-hand text-[clamp(21px,6.4vw,28px)] leading-tight ${penReady && i === current ? 'on' : ''}`}
				>
					{line}
				</p>
			))}
			<p className="pct row-start-2 m-0 text-[13px] font-medium tracking-[.2em] text-sage">{pct}%</p>
		</div>
	)
}
