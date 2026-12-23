import { Monogram } from './Monogram'

/** Where the logo sits, in the middle of the ring. */
const PLACE = { x: 23.8, y: 23.7, width: 45, height: 54.2 }

/**
 * The wax of a seal, with the couple's logo pressed into it. It fills its parent.
 */
export function Wax() {
	return (
		<>
			<div
				className="absolute inset-0 shadow-[0_3px_6px_rgba(80,20,35,.35)]"
				style={{ borderRadius: '48% 52% 55% 45% / 52% 47% 53% 48%', background: 'radial-gradient(circle at 35% 30%, #CF7389, #A8475F 62%, #8C354C)' }}
			/>
			<svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full">
				<circle cx="50" cy="50" r="36" fill="none" stroke="#8C354C" strokeWidth="1.5" opacity=".6" />
				<Monogram {...PLACE} x={PLACE.x + 0.5} y={PLACE.y + 0.8} fill="#7A2A40" />
				<Monogram {...PLACE} fill="#FCE6EA" />
			</svg>
		</>
	)
}
