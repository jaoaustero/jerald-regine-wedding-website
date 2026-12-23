import { useDragonfly } from '../../hooks/useDragonfly'
import { Dragonfly } from '../atoms/Dragonfly'
import { TrailSparkles } from '../atoms/TrailSparkles'

/** A circle drawn by hand around 0,0, its end overlapping its start. */
const RING =
	'M9.6 -2.8 C 8.4 -8.4, 2 -11, -3.8 -9.4 C -9.6 -7.8, -11.8 -1.4, -9.6 4 C -7.4 9.4, -0.8 11.4, 4.8 9 C 10 6.8, 11.6 1, 9.2 -4.2 C 8.2 -6.2, 6.6 -7.8, 4.6 -8.8'

/**
 * The mouse cursor, drawn as a dragonfly. It flies nose first to wherever the mouse goes,
 * turns round to face the way it is heading, leaves a trail of sparkles, folds its wings
 * when the mouse stops, and draws a circle around anything that can be pressed (see
 * useDragonfly and index.css).
 */
export function DragonflyCursor() {
	const ref = useDragonfly<HTMLDivElement>()
	return (
		<div ref={ref} popover="manual" aria-hidden="true" className="dragonfly">
			<TrailSparkles count={24} />
			<div className="dragonfly-body">
				<svg viewBox="-14 -14 28 28" className="dragonfly-ring">
					<path d={RING} pathLength="1" fill="none" stroke="#B4536B" strokeWidth="1.3" strokeLinecap="round" />
				</svg>
				<div className="dragonfly-turn">
					<div className="dragonfly-pitch">
						<Dragonfly className="dragonfly-art" />
					</div>
				</div>
			</div>
		</div>
	)
}
