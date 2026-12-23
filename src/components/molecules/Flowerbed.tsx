import type { CSSProperties, MouseEvent } from 'react'
import { useFlowerbed } from '../../context/Flowerbed'
import { useInView } from '../../hooks/useInView'
import { pickLook } from '../../lib/flowerbed'
import { ButterflyDrawing } from '../atoms/illustrations/ButterflyDrawing'
import { Grass } from '../atoms/Grass'
import { Stem } from '../atoms/Stem'

/** How many flowers the bed holds. The oldest make room for new ones. */
const MOST = 24

/** The words above the flowers, by how many there are, and what pressing the grass does. */
export type FlowerbedText = { none: string; one: string; many: string; plant: string }

/**
 * Picks the words above the flowers. "{count}" in them becomes the number planted.
 */
function wordsFor(count: number, { none, one, many }: FlowerbedText): string {
	if (!count) return none
	return count === 1 ? one : many.replace('{count}', String(count))
}

/**
 * A bed with the flowers the guest planted on the opening screen. They grow once it comes into
 * sight, a butterfly flies over them, and pressing the grass plants more.
 */
export function Flowerbed({ text }: { text: FlowerbedText }) {
	const [ref, inView] = useInView<HTMLDivElement>()
	const { flowers, sow } = useFlowerbed()

	/** Plants a flower where the guest pressed, or anywhere if they used the keyboard. */
	const plant = ({ detail, clientX, currentTarget }: MouseEvent<HTMLButtonElement>) => {
		const { left, width } = currentTarget.getBoundingClientRect()
		sow({ ...pickLook(), across: detail ? (clientX - left) / width : 0.08 + Math.random() * 0.84, wait: 0 })
	}

	return (
		<div ref={ref} className={`stage @container relative h-[248px] sm:h-[300px] ${inView ? 'on' : ''}`}>
			<p aria-live="polite" className="m-0 px-6 font-hand text-[25px] leading-tight text-balance text-sage">
				{wordsFor(flowers.length, text)}
			</p>
			<Grass />
			{flowers.slice(-MOST).map(({ id, across, wait, color, size, bend, tip, leaves, delay }) => (
				<span
					key={id}
					className="sprout pointer-events-none absolute bottom-10 aspect-[3/2] w-[300px] -translate-x-1/2 sm:w-[390px]"
					style={{ left: `${across * 100}%`, '--wait': `${wait}s` } as CSSProperties}
				>
					<Stem base={[0.5, 1]} {...{ bend, tip, leaves, delay }} bloom={{ color, size: size * 0.95 }} grown={1} />
				</span>
			))}
			<span aria-hidden="true" className="roam pointer-events-none absolute top-0 left-0 w-9 sm:w-10">
				<ButterflyDrawing />
			</span>
			<button
				type="button"
				aria-label={text.plant}
				onClick={plant}
				className="absolute inset-x-0 top-10 bottom-0 border-0 bg-transparent -outline-offset-4"
			/>
		</div>
	)
}
