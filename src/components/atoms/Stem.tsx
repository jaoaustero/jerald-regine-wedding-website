import { leavesOf, type Point, type StemShape } from '../../lib/stem'

/** One leaf, drawn from its stalk end at 0,0 and pointing right. */
const LEAF = 'M0 0 C 4 -6.5, 11 -5.5, 15 0 C 11 5, 4 6, 0 0 Z'

export type StemSpec = StemShape & {
	/** Where the stem starts, as a share of the parent's width and height (0 to 1). */
	base: Point
	/** The flower at the tip, if the stem has one. */
	bloom?: { color: string; size: number }
	/** Offsets the sway so neighbours don't move in step, in seconds. */
	delay?: number
}

/**
 * A flower stem that grows: the stalk draws itself from the base, each leaf pops out
 * as the stalk passes it, and the flower opens at the tip. Its shape is measured in
 * units of a parent 300 wide and 200 tall.
 * @param grown How much of the stem has grown, from 0 to 1.
 */
export function Stem({ base, bend, tip, leaves, bloom, delay = 0, grown }: StemSpec & { grown: number }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="-70 -150 140 160"
			className="stem pointer-events-none absolute aspect-[7/8] w-[46.667%] overflow-visible"
			style={{ left: `${base[0] * 100 - 23.333}%`, top: `${base[1] * 100 - 75}%`, animationDelay: `${delay}s` }}
		>
			<path className="stem-stalk" pathLength="1" d={`M0 0 Q ${bend} ${tip}`} style={{ strokeDashoffset: 1 - grown, opacity: grown > 0 ? 1 : 0 }} />
			{leavesOf({ bend, tip, leaves }).map((leaf) => (
				<g key={leaf.at} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle})`}>
					<path className={`stem-leaf ${grown >= leaf.at ? 'out' : ''}`} d={LEAF} />
				</g>
			))}
			{bloom && (
				<g transform={`translate(${tip})`}>
					<use
						href="#bloom"
						className={`stem-bloom ${grown >= 1 ? 'out' : ''}`}
						x={-bloom.size / 2}
						y={-bloom.size / 2}
						width={bloom.size}
						height={bloom.size}
						style={{ color: bloom.color }}
					/>
				</g>
			)}
		</svg>
	)
}
