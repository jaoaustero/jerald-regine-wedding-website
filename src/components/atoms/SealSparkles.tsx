import type { CSSProperties } from 'react'

/** A four-point star around 0,0. */
export const SPARKLE = 'M0 -10 C 0.6 -3.5, 3.5 -0.6, 10 0 C 3.5 0.6, 0.6 3.5, 0 10 C -0.6 3.5, -3.5 0.6, -10 0 C -3.5 -0.6, -0.6 -3.5, 0 -10 Z'
/** A small heart around 0,0. */
export const HEART = 'M0 8 C -9 1, -8 -7, -3.5 -7 C -1 -7, 0 -4.5, 0 -3.5 C 0 -4.5, 1 -7, 3.5 -7 C 8 -7, 9 1, 0 8 Z'

/** Each piece: how far it flies across (x) and down (y) and how big it is, all in envelope widths, and its look. */
const PIECES = [
	{ x: -0.27, y: -0.11, size: 0.062, d: SPARKLE, fill: '#F6DE9C' },
	{ x: -0.16, y: -0.24, size: 0.045, d: HEART, fill: '#F2B8C6' },
	{ x: -0.03, y: -0.31, size: 0.075, d: SPARKLE, fill: '#F6DE9C' },
	{ x: 0.12, y: -0.26, size: 0.043, d: SPARKLE, fill: '#FFFEFB' },
	{ x: 0.24, y: -0.15, size: 0.053, d: HEART, fill: '#F2B8C6' },
	{ x: 0.3, y: 0.02, size: 0.048, d: SPARKLE, fill: '#F6DE9C' },
	{ x: -0.3, y: 0.05, size: 0.043, d: HEART, fill: '#D9C9EE' },
	{ x: 0.09, y: 0.19, size: 0.037, d: SPARKLE, fill: '#FFFEFB' },
	{ x: -0.12, y: 0.17, size: 0.045, d: SPARKLE, fill: '#F6DE9C' },
]

/**
 * Sparkles and little hearts that burst from under the wax seal as it lifts.
 */
export function SealSparkles() {
	return (
		<div aria-hidden="true" className="pointer-events-none absolute top-[60%] left-1/2 z-[5]">
			{PIECES.map(({ x, y, size, d, fill }, i) => (
				<svg
					key={`${x} ${y}`}
					viewBox="-12 -12 24 24"
					className="spark absolute aspect-square overflow-visible"
					style={{ width: `calc(var(--env-w) * ${size})`, '--fly-x': x, '--fly-y': y, '--spark-delay': `${i * 0.03}s` } as CSSProperties}
				>
					<path d={d} fill={fill} stroke="#55705A" strokeWidth="1" strokeLinejoin="round" />
				</svg>
			))}
		</div>
	)
}
