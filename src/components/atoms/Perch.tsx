/**
 * Marks a line of text as a place for the dragonfly to land on touch screens (see TouchDragonfly).
 * It goes inside the line, which must be positioned.
 */
export function Perch() {
	return <span data-perch aria-hidden="true" className="pointer-events-none absolute inset-0" />
}
