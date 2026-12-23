import { useId } from 'react'

/** The circle the place is written along. */
const RING = 'M13.5 50 a36.5 36.5 0 0 1 73 0 a36.5 36.5 0 0 1 -73 0'
const WAVES = [32, 46, 60].map((y) => `M104 ${y} C 118 ${y - 7}, 130 ${y + 7}, 144 ${y} S 172 ${y - 7}, 194 ${y}`).join(' ')

type Props = {
	/** The words around the ring. */
	place: string
	/** The day, such as "8 Sept", and the year below it. */
	date: { day: string; year: string }
	className?: string
}

/**
 * A round postmark with a place and a date, and the wavy lines that cancel the stamp beside it.
 */
export function DatedPostmark({ place, date, className = '' }: Props) {
	const ring = useId()
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 200 100"
			fill="none"
			stroke="#A8475F"
			strokeWidth="1.7"
			strokeLinecap="round"
			className={`overflow-visible ${className}`}
		>
			<path id={ring} d={RING} stroke="none" />
			<circle cx="50" cy="50" r="46" />
			<circle cx="50" cy="50" r="30" />
			<g fill="#A8475F" stroke="none" fontFamily="'Inter Variable', sans-serif">
				<text fontSize="9.5" fontWeight="500">
					<textPath href={`#${ring}`} textLength="224" lengthAdjust="spacing">
						{place.toUpperCase()} ·
					</textPath>
				</text>
				<text x="50" y="48" textAnchor="middle" fontSize="12" fontWeight="600">
					{date.day.toUpperCase()}
				</text>
				<text x="50" y="62" textAnchor="middle" fontSize="12">
					{date.year}
				</text>
			</g>
			<path d={WAVES} />
		</svg>
	)
}
