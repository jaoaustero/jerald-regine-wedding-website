import { ChurchWalls } from './ChurchWalls'

const HILL = 'M0 470 C 60 446, 130 462, 180 452 S 290 440, 340 462 V560 H0 Z'

/** Puts the church on top of the hill. */
const ON_HILL = 'translate(62 226) scale(1.8)'

/** The door and the windows in the towers. */
const OPENINGS =
	'M52 132 V114 C52 103, 68 103, 68 114 V132Z M26 108 V94 C26 88, 32 88, 32 94 V108Z M88 108 V94 C88 88, 94 88, 94 94 V108Z M26 78 V68 C26 63, 32 63, 32 68 V78Z M88 78 V68 C88 63, 94 63, 94 68 V78Z'

type Props = {
	/** How much darker than by day it is, from 0 to 1. */
	shade: number
	/** Whether the lamps are on inside. */
	lamps: boolean
}

/**
 * The church on its hill. The evening darkens both, but not the windows once the lamps are on.
 */
export function ChurchOnHill({ shade, lamps }: Props) {
	return (
		<>
			<path d={HILL} fill="#CFE0CC" stroke="#55705A" strokeWidth="1.5" />
			<g transform={ON_HILL} fill="#D7EADF" stroke="#2F3A33" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round">
				<ChurchWalls />
			</g>
			<g className="dusk" fill="#2D3A5A" style={{ opacity: shade }}>
				<path d={HILL} />
				<g transform={ON_HILL}>
					<ChurchWalls />
				</g>
			</g>
			<g className="lamps" transform={ON_HILL} fill={lamps ? '#F6DE9C' : '#FFFEFB'} stroke="#2F3A33" strokeWidth="1.1" strokeLinejoin="round">
				<circle cx="60" cy="86" r="8" />
				<path d={OPENINGS} />
			</g>
		</>
	)
}
