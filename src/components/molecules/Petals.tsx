import { scatterPetals } from '../../lib/petals'
import { Petal } from '../atoms/Petal'

/** The many small petals far behind the envelope, and the few large ones that pass in front of it. */
const SETS = {
	back: scatterPetals(18, 8, [12, 20]),
	front: scatterPetals(5, 27, [24, 34]),
}

/**
 * Loose petals drifting down the whole screen. Phones get every other one.
 * @param depth Which set to show.
 */
export function Petals({ depth }: { depth: keyof typeof SETS }) {
	return (
		<div aria-hidden="true" className={`petals petals-${depth} pointer-events-none absolute -inset-8 overflow-hidden max-sm:*:even:hidden`}>
			{SETS[depth].map((petal) => (
				<Petal key={petal.left} {...petal} />
			))}
		</div>
	)
}
