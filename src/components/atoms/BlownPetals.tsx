import { cycle, PETALS } from '../../lib/palette'

/** How far down each petal starts, in %, and how long after the first it comes, in seconds. */
const PETALS_BLOWN = [
	[12, 0],
	[32, 0.5],
	[55, 0.2],
	[71, 0.9],
	[81, 0.4],
]

/**
 * Petals that the wind blows past from left to right, each time the photos on the line are caught by it.
 */
export function BlownPetals() {
	return (
		<div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-clip max-md:hidden">
			{PETALS_BLOWN.map(([top, delay], i) => (
				<svg
					key={top}
					viewBox="-10 -10 20 20"
					className="blown absolute -left-10 size-4 overflow-visible"
					style={{ top: `${top}%`, animationDelay: `${delay - 4}s` }}
				>
					<path d="M0 9 C -8 2, -6 -9, 0 -9 C 6 -9, 8 2, 0 9 Z" fill={cycle(PETALS, i)} stroke="#55705A" strokeWidth=".9" />
				</svg>
			))}
		</div>
	)
}
