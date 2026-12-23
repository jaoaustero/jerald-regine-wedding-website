import type { CSSProperties } from 'react'

/** Where each note flies to in px, how far it turns on the way, when it sets off, and its colour. */
const NOTES = [
	{ x: -50, y: -10, turn: -26, wait: 0, color: '#B4536B' },
	{ x: -42, y: 34, turn: 20, wait: 0.25, color: '#4F6753' },
	{ x: -8, y: 50, turn: -14, wait: 0.5, color: '#8B6BB1' },
]

/**
 * Three little notes that fly out of their parent once, away from the corner of the window.
 */
export function FlyingNotes() {
	return NOTES.map(({ x, y, turn, wait, color }) => (
		<svg
			key={color}
			aria-hidden="true"
			viewBox="0 0 12 16"
			className="flying-note pointer-events-none absolute top-[calc(50%-8px)] left-[calc(50%-6px)] h-4 w-3 overflow-visible"
			style={{ '--x': `${x}px`, '--y': `${y}px`, '--turn': `${turn}deg`, animationDelay: `${wait}s` } as CSSProperties}
			fill={color}
			stroke={color}
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<ellipse cx="3.2" cy="13" rx="2.6" ry="2" transform="rotate(-18 3.2 13)" />
			<path d="M5.7 12.6 C 5.9 9, 5.6 5.2, 5.8 1.8 C 6.8 4.4, 10.6 5, 9.6 8.8" fill="none" strokeWidth="1.5" />
		</svg>
	))
}
