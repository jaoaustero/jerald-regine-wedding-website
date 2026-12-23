import type { CSSProperties } from 'react'
import { burst } from '../../../lib/burst'

const BOX = '-80 -80 160 160'

type Props = {
	color: string
	/** Whether it bursts into a heart instead of a circle. */
	heart?: boolean
	/** When it goes up, in seconds. */
	at: number
	/** Size and position classes. It bursts in the middle. */
	className?: string
	/** How far off that position it bursts, to the right and down, in vw. */
	drift?: [x: number, y: number]
	/** How big it is, compared to that size. */
	scale?: number
	/** Called as it goes up. */
	onLaunch?: () => void
}

/**
 * A firework like those in the schedule, but big and on its own. It climbs from the bottom of the
 * screen with a tail of sparks, lights up the sky and bursts once, with a small burst inside the big one.
 */
export function Skyrocket({ color, heart, at, className = '', drift: [x, y] = [0, 0], scale = 1, onLaunch }: Props) {
	const outer = burst(70, heart)
	const inner = burst(38, heart)
	return (
		<div
			aria-hidden="true"
			className={`skyrocket pointer-events-none absolute aspect-square ${className}`}
			style={{ '--at': `${at}s`, '--scale': scale, color, marginLeft: `${x}vw`, marginTop: `${y}vw` } as CSSProperties}
			onAnimationStart={(e) => e.animationName === 'rocket' && onLaunch?.()}
		>
			<svg viewBox={BOX} className="rocket absolute inset-0 size-full overflow-visible" stroke="currentColor" strokeLinecap="round">
				<path d="M0 0 h.01" stroke="#FCE9B8" strokeWidth="3.6" />
				<path d="M0 5 V14" strokeWidth="1.9" />
				<path d="M0 19 V27 M0 32 V37" strokeWidth="1.2" opacity=".5" />
			</svg>
			<div className="flash absolute inset-0" />
			<svg viewBox={BOX} className="burst absolute inset-0 size-full overflow-visible" fill="none" stroke="currentColor" strokeLinecap="round">
				<path d={outer.trails} strokeWidth="1.8" />
				<path d={outer.sparks} stroke="#FCE9B8" strokeWidth="4.2" />
				<g transform={heart ? undefined : 'rotate(15)'}>
					<path d={inner.trails} strokeWidth="1.3" opacity=".7" />
					<path d={inner.sparks} strokeWidth="2.8" />
				</g>
			</svg>
		</div>
	)
}
