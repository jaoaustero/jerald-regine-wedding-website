import type { Planted } from '../../hooks/useGarden'
import { Bloom } from '../atoms/Bloom'

/**
 * The flowers guests have planted on the opening screen. They drop away with the envelope.
 */
export function Garden({ flowers }: { flowers: Planted[] }) {
	return (
		<div aria-hidden="true" className="envp pointer-events-none absolute inset-0">
			{flowers.map(({ id, x, y, size, turn, color }) => (
				<span key={id} className="planted absolute" style={{ left: x, top: y, width: size, height: size, rotate: `${turn}deg` }}>
					<Bloom color={color} className="block size-full" />
				</span>
			))}
		</div>
	)
}
