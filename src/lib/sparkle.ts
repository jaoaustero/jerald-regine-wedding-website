/** How far the trail goes between one sparkle and the next, in px. */
const EVERY = 14

/** The shortest wait between two sparkles, in ms, so a fast flight cannot use them all up at once. */
const WAIT = 30

/** How far a sparkle starts from where it was shed, at most, in px. */
const SCATTER = 7

/**
 * Picks a random number between two others.
 */
function roll(low: number, high: number) {
	return low + Math.random() * (high - low)
}

/**
 * Lets one sparkle pop out at a spot on the screen, then drift down, turn, shrink and fade.
 */
function twinkle(spark: Element, x: number, y: number) {
	const size = roll(0.7, 1.5)
	const turn = roll(70, 170) * (Math.random() < 0.5 ? -1 : 1)
	const fall = { x: roll(-8, 8), y: roll(8, 20) }
	/** Where and how the sparkle is at a share of the way through its life. */
	const pose = (share: number, scale: number) =>
		`translate(${(x + fall.x * share).toFixed(1)}px, ${(y + fall.y * share).toFixed(1)}px) scale(${scale.toFixed(2)}) rotate(${(turn * share).toFixed(0)}deg)`
	for (const old of spark.getAnimations()) old.cancel()
	spark.animate(
		[
			{ opacity: 0, transform: pose(0, 0) },
			{ opacity: 1, transform: pose(0.12, size), offset: 0.12 },
			{ opacity: 1, transform: pose(0.55, size * 0.8), offset: 0.55 },
			{ opacity: 0, transform: pose(1, size * 0.25) },
		],
		{ duration: roll(550, 850), easing: 'ease-out' },
	)
}

/**
 * Makes a trail out of a set of sparkles, which take turns.
 * @param sparks Elements that sit at the top left of the screen and stay hidden unless animated.
 * @returns A function to call with each new spot along the way. It sheds a sparkle near
 * the spot whenever the trail has gone far enough since the last one.
 */
export function sparkleTrail(sparks: Element[]) {
	let last = { x: 0, y: 0, at: -WAIT }
	let turn = 0
	return (x: number, y: number) => {
		const now = performance.now()
		if (!sparks.length || now - last.at < WAIT || Math.hypot(x - last.x, y - last.y) < EVERY) return
		last = { x, y, at: now }
		twinkle(sparks[turn++ % sparks.length], x + roll(-SCATTER, SCATTER), y + roll(-SCATTER, SCATTER))
	}
}
