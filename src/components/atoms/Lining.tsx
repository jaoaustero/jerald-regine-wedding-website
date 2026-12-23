type Props = {
	/** The piece's viewBox; it stretches to fill the parent. */
	box: string
	/** The piece's outline, as an SVG path. */
	d: string
	className?: string
}

/**
 * A piece of the flowery paper lining the inside of the envelope.
 */
export function Lining({ box, d, className = '' }: Props) {
	return (
		<svg aria-hidden="true" viewBox={box} preserveAspectRatio="none" className={`absolute inset-0 size-full ${className}`}>
			<path d={d} fill="url(#lining) #F8E3E8" />
		</svg>
	)
}
