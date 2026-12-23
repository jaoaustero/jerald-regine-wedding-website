import { ChurchWalls } from './ChurchWalls'

/**
 * A bell hanging in one of the towers. It rings before each drive, and while the church is
 * hovered (see ".bell" in index.css).
 * @param x The middle of the tower.
 * @param lag Starts it a moment after the other bell, in seconds.
 */
function Bell({ x, lag = 0 }: { x: number; lag?: number }) {
	return (
		<g className="bell" strokeWidth="1.4" style={{ animationDelay: `${lag}s` }}>
			<g className="bell-swing">
				<path d={`M${x} 62 c -4.5 1 -3.5 8 -5.5 13 h11 c -2 -5 -1 -12 -5.5 -13z`} fill="#F6DE9C" />
				<circle cx={x} cy="77" r="1.6" fill="#2F3A33" stroke="none" />
			</g>
		</g>
	)
}

/**
 * A twin-spired church with a bell in each tower, for the map.
 */
export function ChurchDrawing() {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 120 140"
			className="block w-full"
			fill="#D7EADF"
			stroke="#2F3A33"
			strokeWidth="2"
			strokeLinejoin="round"
			strokeLinecap="round"
		>
			<ChurchWalls />
			<circle cx="60" cy="86" r="8" fill="#F2B8C6" />
			<path d="M52 132 V114 C52 103, 68 103, 68 114 V132" fill="#FFFEFB" />
			<path d="M22 84 V66 C22 58, 36 58, 36 66 V84Z M84 84 V66 C84 58, 98 58, 98 66 V84Z" fill="#FFFEFB" strokeWidth="1.5" />
			<Bell x={29} />
			<Bell x={91} lag={0.12} />
			<path d="M26 108 V98 C26 92, 32 92, 32 98 V108 M88 108 V98 C88 92, 94 92, 94 98 V108 M8 132 H112" fill="none" strokeWidth="1.5" />
		</svg>
	)
}
