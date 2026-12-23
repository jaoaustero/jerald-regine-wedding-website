import { DragonflyWing, type WingSpec } from './DragonflyWing'

/** The fore and hind wings on the side facing us. */
const NEAR: WingSpec[] = [
	{ root: [-8.2, -2.7], spread: -114, folded: -165 },
	{ root: [-10.8, -2.6], spread: -146, folded: -172, size: 0.9, lag: -0.04 },
]

/** The pair on the far side, held a touch further forward so both pairs show. */
const FAR: WingSpec[] = [
	{ root: [-7.4, -2.5], spread: -100, folded: -162 },
	{ root: [-10, -2.4], spread: -132, folded: -169, size: 0.9, lag: -0.04 },
]

const BANDS = 'M-17.5 -2.1 V1.3 M-22.5 -2.5 V.7 M-27.5 -2.7 V-.1 M-32 -2.7 V-.8'
const LEGS = 'M-6.6 2.8 l1.8 2.2 M-9 3.2 l.2 2.6 M-11.4 2.9 l-1.6 2.2'

/** The tail, lifting a little towards its tip, the chest and the head. */
const BODY = (
	<>
		<path d="M-12.4 -1.5 C -20 -2.3, -29 -2.9, -36 -2.7 C -37 -2.6, -37.1 -1.6, -36 -1.4 C -29 -0.6, -20 1.2, -12.4 1.7 Z" fill="#6B8A70" />
		<ellipse cx="-9.2" cy=".1" rx="4.3" ry="3.2" fill="#4F6753" />
		<circle cx="-3.1" r="3.1" fill="#4F6753" />
	</>
)

/**
 * A dragonfly seen from the side, facing right, with the tip of its nose at 0,0. A pale
 * edge around its body keeps it clear of dark pictures.
 * @param className Size and position classes.
 */
export function Dragonfly({ className = '' }: { className?: string }) {
	return (
		<svg viewBox="-40 -24 46 36" className={className} strokeLinecap="round" strokeLinejoin="round">
			{FAR.map((wing) => (
				<DragonflyWing key={wing.spread} {...wing} far />
			))}
			<g stroke="#FFFEFB" strokeWidth="2.6">
				{BODY}
			</g>
			<g stroke="#2F3A33" strokeWidth=".7">
				<path d={LEGS} fill="none" strokeWidth=".6" />
				{BODY}
				<path d={BANDS} fill="none" stroke="#BFD8BC" />
				<ellipse cx="-2.5" cy="-.9" rx="2" ry="1.9" fill="#B4536B" />
			</g>
			<circle cx="-1.8" cy="-1.5" r=".55" fill="#FFFEFB" />
			{NEAR.map((wing) => (
				<DragonflyWing key={wing.spread} {...wing} />
			))}
		</svg>
	)
}
