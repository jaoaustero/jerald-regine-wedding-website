import { tearPath } from '../../lib/tear'

type Props = {
	/** Paper colour; should match the sheet it belongs to. */
	color: string
	/** Any whole number; each seed gives a different tear. */
	seed: number
}

/**
 * The ragged top edge of a torn sheet of paper.
 */
export function TornEdge({ color, seed }: Props) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 1200 20"
			preserveAspectRatio="none"
			className="torn-edge pointer-events-none absolute bottom-[calc(100%-1px)] left-0 h-[18px] w-full drop-shadow-[0_-5px_5px_rgba(47,58,51,.12)]"
			style={{ color }}
		>
			<path fill="currentColor" d={tearPath(seed)} />
		</svg>
	)
}
