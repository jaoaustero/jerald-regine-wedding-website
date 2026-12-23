import type { CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { useHop } from '../../hooks/useHop'
import { TAPE_COLORS } from '../../lib/palette'
import { Dragonfly } from '../atoms/Dragonfly'
import { SPARKLE } from '../atoms/SealSparkles'

/** The sparkles it sheds: how much of the way was left, how high it flew there, and when, in seconds. */
const SPARKLES = [
	{ left: 0.64, lift: -72, at: 0.55 },
	{ left: 0.4, lift: -62, at: 0.72 },
	{ left: 0.2, lift: -50, at: 0.9 },
]

/**
 * The dragonfly for touch screens, which have no mouse for it to follow. It sits on the heading
 * being read, and flies to the next one as the page scrolls (see useHop and index.css).
 */
export function TouchDragonfly() {
	const { ref, hop, flying, onAnimationEnd } = useHop<HTMLSpanElement>()
	if (!hop) return null
	const { x, y } = hop.from
	const facesLeft = flying ? x > 0 : hop.side === 'right'
	const path = { left: `${hop.at}%`, '--from-x': `${x}px`, '--from-y': `${y}px`, '--lean': facesLeft ? -1 : 1 } as CSSProperties
	return createPortal(
		<span aria-hidden="true" className="hopper" style={path} data-flying={flying || undefined} data-left={facesLeft || undefined}>
			{SPARKLES.map(({ left, lift, at }, i) => (
				<svg
					key={left}
					viewBox="-12 -12 24 24"
					className="hopper-spark"
					style={{ '--left': left, '--lift': `${lift}px`, '--at': `${at}s` } as CSSProperties}
				>
					<path d={SPARKLE} fill={TAPE_COLORS[i]} stroke="#55705A" strokeLinejoin="round" />
				</svg>
			))}
			<span ref={ref} className="hopper-hop block" onAnimationEnd={onAnimationEnd}>
				<span className="hopper-arc block">
					<span className="hopper-turn block">
						<Dragonfly className="hopper-art" />
					</span>
				</span>
			</span>
		</span>,
		hop.perch,
	)
}
