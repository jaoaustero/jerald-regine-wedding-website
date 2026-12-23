import type { ReactNode } from 'react'
import { useFontReady } from '../../hooks/useFontReady'
import { useTurns } from '../../hooks/useTurns'

/** How long each waiting line stays, in ms. */
const LINE_EVERY = 2400
/** The handwriting font; no line is written until it has loaded. */
const HAND = '500 28px "Caveat Variable"'

type Props = {
	/** Handwritten lines that take turns while the site loads. */
	waiting: string[]
	/** The line for every other moment, by the name of that moment. */
	lines: Record<string, string>
	/** The moment it is now, or "waiting" while the site loads. */
	moment: string
	/** Loading progress from 0 to 100, shown under the waiting lines. */
	pct: number
	/** What the guest can do, shown under the other lines. */
	children?: ReactNode
}

/**
 * The words under the envelope: a handwritten line that is rewritten as things happen, and below
 * it how far the loading has got, or what the guest can do next. The lines share one spot.
 */
export function LoaderCaption({ waiting, lines, moment, pct, children }: Props) {
	const loading = moment === 'waiting'
	const turn = useTurns(waiting.length, LINE_EVERY, loading)
	const penReady = useFontReady(HAND)
	const current = loading ? `waiting-${turn}` : moment
	const all = [...waiting.map((line, i) => [`waiting-${i}`, line]), ...Object.entries(lines)]
	return (
		<div className="ldt flex flex-col items-center px-5 text-center">
			<div role="status" className="grid items-end justify-items-center">
				{all.map(([name, line]) => (
					<p
						key={name}
						aria-hidden={name !== current}
						className={`caption-line col-start-1 row-start-1 m-0 font-hand text-[clamp(21px,6.4vw,28px)] leading-tight text-balance ${penReady && name === current ? 'on' : ''}`}
					>
						{line}
					</p>
				))}
			</div>
			{loading ? <p className="mt-1 mb-0 text-[13px] font-medium tracking-[.2em] text-sage">{pct}%</p> : children}
		</div>
	)
}
