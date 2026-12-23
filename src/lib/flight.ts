/** How far the mouse must double back before the dragonfly turns round, in px. */
const TURNS_AFTER = 14

/** How far behind the mouse a point is towed to find the line of flight, in px. Longer gives gentler climbs. */
const TOW = 26

/** The steepest the dragonfly climbs or dives, in degrees. */
const STEEPEST = 46

/** How the dragonfly is flying. */
export type Flight = {
	/** 1 when it faces right, -1 when it faces left. */
	facing: 1 | -1
	/** How far its nose points up (negative) or down (positive), in degrees. */
	pitch: number
	/** The furthest the mouse has gone the way the dragonfly faces. */
	lead: number
	/** The point towed behind the mouse. */
	tow: { x: number; y: number }
}

/**
 * Keeps a number within a range.
 */
function between(value: number, low: number, high: number) {
	return Math.max(low, Math.min(high, value))
}

/**
 * Starts a flight where the mouse first shows up: level, and facing right.
 */
export function takeOff(x: number, y: number): Flight {
	return { facing: 1, pitch: 0, lead: x, tow: { x, y } }
}

/**
 * Carries a flight on to where the mouse is now. The dragonfly turns round once the mouse
 * has doubled back far enough, and climbs or dives along the line from the towed point.
 */
export function flyTo({ facing, lead, tow }: Flight, x: number, y: number): Flight {
	const ahead = (x - lead) * facing
	const turned = ahead < -TURNS_AFTER
	const slack = Math.min(1, TOW / Math.hypot(x - tow.x, y - tow.y))
	const towed = { x: x - (x - tow.x) * slack, y: y - (y - tow.y) * slack }
	const climb = (Math.asin(between((y - towed.y) / TOW, -1, 1)) * 180) / Math.PI
	return {
		facing: turned ? (-facing as 1 | -1) : facing,
		pitch: between(climb, -STEEPEST, STEEPEST),
		lead: turned || ahead > 0 ? x : lead,
		tow: towed,
	}
}
