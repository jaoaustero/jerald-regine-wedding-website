import type { CSSProperties } from 'react'

/** A wing lying along the x axis from its root at 0,0, and the vein down its middle. */
const OUTLINE = 'M0 0 C 3 -2.6, 13 -4, 19 -2.6 C 21 -2, 21 0.6, 19 1.2 C 13 2.6, 4 1.6, 0 0 Z'
const VEIN = 'M1.5 -0.2 C 7 -1.2, 13 -1.4, 19.4 -0.9'

export type WingSpec = {
	/** Where it joins the body. */
	root: [x: number, y: number]
	/** The angle it is held at in flight, in degrees. */
	spread: number
	/** The angle it lies at when folded back, in degrees. */
	folded: number
	/** Length, as a share of the longest wing. */
	size?: number
	/** Shifts its beat against the other wings, in seconds. */
	lag?: number
}

/**
 * One dragonfly wing. It beats while the dragonfly flies and folds back when it lands (see index.css).
 * @param far Whether it is on the far side of the body, and so drawn fainter.
 */
export function DragonflyWing({ root, spread, folded, size = 1, lag = 0, far = false }: WingSpec & { far?: boolean }) {
	const angles = { '--spread': `${spread}deg`, '--folded': `${folded}deg` } as CSSProperties
	return (
		<g transform={`translate(${root[0]} ${root[1]}) scale(${size})`} opacity={far ? 0.6 : 1}>
			<g className="dragonfly-beat" style={{ animationDelay: `${lag}s` }}>
				<g className="dragonfly-wing" style={angles}>
					<path d={OUTLINE} fill="#D9C9EE" fillOpacity=".82" stroke="#55705A" strokeWidth=".7" strokeLinejoin="round" />
					<path d={VEIN} fill="none" stroke="#55705A" strokeWidth=".4" opacity=".6" />
				</g>
			</g>
		</g>
	)
}
