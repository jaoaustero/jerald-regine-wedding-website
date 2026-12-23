/**
 * The walls, spires and crosses of the twin-spired church, on a 120 x 140 canvas. Windows,
 * doors and bells are drawn over it by whoever uses it.
 */
export function ChurchWalls() {
	return (
		<>
			<path d="M18 52 H40 V132 H18Z M80 52 H102 V132 H80Z" />
			<path d="M15 52 L29 12 L43 52Z M77 52 L91 12 L105 52Z" />
			<path d="M29 12 V2 M25 6 H33 M91 12 V2 M87 6 H95" fill="none" />
			<path d="M40 74 L60 50 L80 74 V132 H40Z" />
		</>
	)
}
