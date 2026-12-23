import type { CSSProperties } from 'react'
import type { PetalSpec } from '../../lib/petals'

/**
 * A loose petal that drifts down its parent, swaying and turning over as it falls,
 * then starts again from the top.
 */
export function Petal({ left, size, color, fall, sway, turn, drift, lead }: PetalSpec) {
	const motion = { '--fall': `${fall}s`, '--sway': `${sway}s`, '--turn': `${turn}s`, '--drift': `${drift}px`, '--lead': `${-lead}s` }
	return (
		<span className="petal absolute -top-12" style={{ left: `${left}%`, color, ...motion } as CSSProperties}>
			<span className="petal-sway block">
				<svg viewBox="-10 -10 20 20" width={size} height={size} className="petal-turn block overflow-visible">
					<path d="M0 9 C -8 2, -6 -9, 0 -9 C 6 -9, 8 2, 0 9 Z" />
				</svg>
			</span>
		</span>
	)
}
