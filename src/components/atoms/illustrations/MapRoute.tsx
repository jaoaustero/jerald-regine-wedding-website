import { Jeepney } from './Jeepney'
import { RouteFlourish } from './RouteFlourish'

/** The road from A to B. ".jeepney" in index.css follows the same line. */
const ROUTE = 'M255 340 C 300 440, 420 470, 510 360 S 610 170, 715 190'
const HAND = "'Caveat Variable', cursive"

type Props = {
	/** Travel time shown in the pill, such as "30–40 mins". */
	time: string
	/** Small note under the pill. */
	note: string
	/** The words on the side of the jeepney. */
	sign: string
}

/**
 * The marching dashed route from A to B.
 */
function RouteLine() {
	return (
		<>
			<path d={ROUTE} fill="none" stroke="#FFFEFB" strokeWidth="12" strokeLinecap="round" />
			<path className="route" d={ROUTE} fill="none" stroke="#B4536B" strokeWidth="4.5" strokeLinecap="round" />
			<circle cx="255" cy="340" r="9" fill="#FFFEFB" stroke="#B4536B" strokeWidth="4" />
			<circle cx="715" cy="190" r="9" fill="#B4536B" stroke="#FFFEFB" strokeWidth="3" />
		</>
	)
}

/**
 * The route between the two venues and its travel time, drawn over the map scenery, with the
 * newlyweds driving along it.
 */
export function MapRoute({ time, note, sign }: Props) {
	return (
		<>
			<RouteLine />
			<g transform="translate(-28 0) rotate(-3 410 318)">
				<rect x="318" y="262" width="184" height="56" rx="28" fill="#FFFEFB" stroke="#2F3A33" strokeWidth="2" />
				<text x="410" y="300" textAnchor="middle" fontFamily={HAND} fontWeight="600" fontSize="34" fill="#2F3A33">
					{time}
				</text>
				<text x="410" y="342" textAnchor="middle" fontFamily={HAND} fontWeight="500" fontSize="23" fill="#4F6753">
					{note}
				</text>
			</g>
			<RouteFlourish />
			<g className="jeepney">
				<g transform="translate(0 -12) scale(1.25)">
					<Jeepney sign={sign} />
				</g>
			</g>
		</>
	)
}
