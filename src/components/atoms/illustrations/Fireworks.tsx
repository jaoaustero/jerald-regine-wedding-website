import type { CSSProperties } from 'react'
import { burst } from '../../../lib/burst'

/** The fireworks: where each one bursts, how far it reaches, its colour, and when it goes up, in seconds. */
const SHOW = [
	{ x: 104, y: 146, size: 54, color: '#F6DE9C', at: 0 },
	{ x: 236, y: 112, size: 50, color: '#D9C9EE', at: 1.3 },
	{ x: 170, y: 196, size: 66, color: '#F2B8C6', at: 2.6, heart: true },
	{ x: 50, y: 262, size: 34, color: '#BFD8BC', at: 4.1 },
	{ x: 284, y: 306, size: 38, color: '#F7CDB0', at: 5.2 },
].map((firework) => ({ ...firework, ...burst(firework.size, firework.heart) }))

/**
 * Fireworks over the church, one of them a heart. They go up one after another for as long as
 * it is night (see "firework" in index.css).
 * @param lit Whether it is night.
 */
export function Fireworks({ lit }: { lit: boolean }) {
	return (
		<g className={`fireworks dusk ${lit ? 'lit' : ''}`} style={{ opacity: lit ? 1 : 0 }} fill="none" strokeLinecap="round">
			<radialGradient id="flash">
				<stop offset="0" stopColor="#FCE9B8" stopOpacity=".42" />
				<stop offset="1" stopColor="#FCE9B8" stopOpacity="0" />
			</radialGradient>
			{SHOW.map(({ x, y, size, color, at, trails, sparks }) => (
				<g key={x} transform={`translate(${x} ${y})`} stroke={color} style={{ '--at': `${at}s` } as CSSProperties}>
					<path className="rocket" d="M0 0 V18" strokeWidth="2.4" />
					<g className="burst">
						<circle r={size * 1.15} fill="url(#flash)" stroke="none" />
						<path d={trails} strokeWidth="2" />
						<path d={sparks} stroke="#FCE9B8" strokeWidth="4.6" />
					</g>
				</g>
			))}
		</g>
	)
}
