/** A round arrow drawn by hand around 30,30, and its tip. */
const ROUND =
	'M47.8 14.6 C 51.4 19, 53.4 24.4, 53 30.4 C 52.5 43, 42.3 53.4, 29.6 53 C 17 52.6, 6.6 42.6, 7 29.7 C 7.4 17.2, 17.4 6.6, 30.2 7 C 33.2 7.1, 36.4 7.7, 39.2 9'
const TIP = 'M35.2 2.8 L39.8 9.2 L32.4 11.2'

type Props = {
	/** The number of seconds to count down. */
	from: number
	className?: string
}

/**
 * Counts down the seconds until something turns over, inside a round arrow that is drawn meanwhile.
 */
export function TurnCountdown({ from, className = '' }: Props) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 60 60"
			className={`overflow-visible ${className}`}
			fill="none"
			stroke="#B4536B"
			strokeWidth="2.2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d={ROUND} opacity=".2" />
			<path d={ROUND} pathLength="1" className="count-arrow" style={{ animationDuration: `${from}s` }} />
			<path d={TIP} className="count-tip" style={{ animationDelay: `${from - 0.3}s` }} />
			{Array.from({ length: from }, (_, i) => (
				<text key={i} x="26.4" y="41" textAnchor="middle" fontSize="36" className="count-number" style={{ animationDelay: `${i}s` }}>
					{from - i}
				</text>
			))}
		</svg>
	)
}
