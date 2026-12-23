import { seededRandom } from '../../../lib/random'

/** Three sets of stars, which twinkle in turn. Each star has a place, in percent, and a size. No two are close with these seeds. */
const SETS = [1396, 1136, 2356].map((seed) => {
	const next = seededRandom(seed)
	return Array.from({ length: 16 }, () => ({ x: next() * 100, y: next() * 100, r: 0.8 + next() * 1.4 }))
})

/**
 * Stars scattered all over their parent.
 */
export function Stars() {
	return SETS.map((stars, i) => (
		<svg key={i} className="twinkle absolute inset-0 size-full" fill="#FCE9B8" style={{ animationDelay: `${-1.6 * i}s` }}>
			{stars.map(({ x, y, r }) => (
				<circle key={x} cx={`${x.toFixed(1)}%`} cy={`${y.toFixed(1)}%`} r={r.toFixed(1)} />
			))}
		</svg>
	))
}
