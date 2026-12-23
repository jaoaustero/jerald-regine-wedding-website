import type { CSSProperties } from 'react'

type Props = {
	/** How far from the middle of the rope it hangs, counted in photos. */
	x: number
	color: string
	/** A head start, so the flags don't flap in step, in seconds. */
	lead: number
}

/**
 * A little flag flapping on the rope.
 */
export function Pennant({ x, color, lead }: Props) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 40 46"
			className="on-rope pennant absolute w-10 overflow-visible max-md:hidden"
			style={{ '--x': x, animationDelay: `${-lead}s` } as CSSProperties}
		>
			<path
				d="M3 1 L37 1 L20 42Z"
				stroke="#2F3A33"
				strokeWidth="1.6"
				strokeLinejoin="round"
				className="transition-[fill] duration-500"
				style={{ fill: color }}
			/>
		</svg>
	)
}
