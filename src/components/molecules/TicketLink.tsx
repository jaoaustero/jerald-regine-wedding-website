import type { CSSProperties } from 'react'
import { useStubTear } from '../../hooks/useStubTear'
import { HEART } from '../atoms/SealSparkles'

/** The little hearts let out by the tear: how far each flies across and up and how big it is, in px, and when, in seconds. */
const HEARTS = [
	{ x: -26, y: -40, size: 15, at: 0.1, color: 'fill-lilac' },
	{ x: 0, y: -54, size: 19, at: 0.16, color: 'fill-blush' },
	{ x: 27, y: -42, size: 13, at: 0.24, color: 'fill-butter' },
]

type Props = {
	/** Id of the section to scroll to. */
	target: string
	label: string
	className?: string
}

/**
 * The RSVP button in the hero: a small ticket, like the one guests get once they say yes. The heart on
 * its stub beats now and then. Reaching for it, or tapping it, tears the stub off, which lets out a few
 * little hearts.
 */
export function TicketLink({ target, label, className = '' }: Props) {
	const { torn, follow } = useStubTear(target)
	return (
		<a
			href={`#${target}`}
			onClick={follow}
			data-torn={torn || undefined}
			className={`pass relative inline-flex h-[52px] text-[13px] font-medium tracking-[.2em] uppercase no-underline ${className}`}
		>
			{HEARTS.map(({ x, y, size, at, color }) => (
				<svg
					key={x}
					aria-hidden="true"
					viewBox="-9 -9 18 18"
					className={`pass-heart absolute top-1/2 right-[52px] overflow-visible stroke-leaf ${color}`}
					style={{ width: size, '--x': `${x}px`, '--y': `${y}px`, '--at': `${at}s` } as CSSProperties}
				>
					<path d={HEART} />
				</svg>
			))}
			<span className="pass-half pass-main relative flex items-center rounded-l-[5px] bg-ink pr-[31px] pl-[35px] text-paper">
				<span aria-hidden="true" className="absolute inset-y-[5px] right-[10px] left-[5px] rounded-[2px] border border-paper/30" />
				{label}
			</span>
			<span aria-hidden="true" className="pass-half pass-stub flex w-[52px] items-center justify-center rounded-r-[5px] bg-blush">
				<svg viewBox="-9 -9 18 18" className="pass-beat w-[21px] overflow-visible fill-rose-deep">
					<path d={HEART} />
				</svg>
			</span>
		</a>
	)
}
