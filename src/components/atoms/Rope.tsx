import { rope } from '../../lib/rope'

type Props = {
	/** Whether this is the first piece of the line, which starts out of sight. */
	first: boolean
	/** Whether this is the last piece of the line, which ends out of sight. */
	last: boolean
}

/**
 * The piece of rope a row of photos hangs from. On a wide screen it runs off both sides. On a
 * narrow one it meets the next piece, so that together they are one long line.
 */
export function Rope({ first, last }: Props) {
	return (
		<svg
			aria-hidden="true"
			viewBox="-1 0 2 1"
			preserveAspectRatio="none"
			className="rope pointer-events-none absolute overflow-visible"
			fill="none"
			stroke="#2F3A33"
			strokeWidth="1.6"
		>
			<path d={rope(-3, 3)} vectorEffect="non-scaling-stroke" className="max-md:hidden" />
			<path d={rope(first ? -1.3 : -1, last ? 1.3 : 1)} vectorEffect="non-scaling-stroke" className="md:hidden" />
		</svg>
	)
}
