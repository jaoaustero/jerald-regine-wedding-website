import type { CSSProperties, HTMLAttributes } from 'react'
import { cycle, TAPE_COLORS, TINTS } from '../../lib/palette'
import { Doodle } from '../atoms/Doodle'
import { Picture } from '../atoms/Picture'
import { Tape } from '../atoms/Tape'

const ROTATIONS = [-6, 4, -3, 5, -4, 3, -5, 6, -2]
const TAPE_ROTATIONS = [-4, 3, -2, 4, -5, 2, -3, 5, -1]

type Props = {
	photo: { src: string; alt: string; caption: string; focus?: string }
	index: number
	/** Resting place in the pile, as fractions of the free space. */
	slot: { x: number; y: number }
	/** How far the guest has dragged it, in pixels. */
	offset: { x: number; y: number }
	/** Any of "top", "drag" and "nudged", separated by spaces. */
	state: string
	/** Pointer handlers from usePileDrag. */
	handlers: HTMLAttributes<HTMLLIElement>
	onOpen: () => void
}

/**
 * One photo in the pile: tilted, taped, draggable, and it opens large when pressed.
 */
export function PhotoCard({ photo, index, slot, offset, state, handlers, onOpen }: Props) {
	const style = {
		left: `calc((100% - var(--w)) * ${slot.x})`,
		top: `calc((100% - var(--w) * 1.42) * ${slot.y})`,
		width: 'var(--w)',
		translate: `${offset.x}px ${offset.y}px`,
		touchAction: 'pan-y',
		'--r': `${cycle(ROTATIONS, index)}deg`,
		'--d': `${(index % 9) * 0.04}s`,
	} as CSSProperties
	return (
		<li className={`ph nudge-target list-none bg-card shadow-[0_10px_24px_-14px_rgba(47,58,51,.45)] ${state}`} style={style} onClick={onOpen} {...handlers}>
			<Tape fluid={0.54} color={cycle(TAPE_COLORS, index)} rotate={cycle(TAPE_ROTATIONS, index)} />
			<button
				type="button"
				aria-label={`Photo ${index + 1}, ${photo.caption}: drag to move, press to open`}
				className="block w-full cursor-[inherit] border-0 bg-transparent px-3 pt-3 pb-2 text-center"
			>
				<Picture src={photo.src} alt={photo.alt} tint={cycle(TINTS, index)} focus={photo.focus} className="aspect-[4/5]" />
				<span className="block pt-1.5 font-hand text-[clamp(18px,2vw,24px)] leading-tight">{photo.caption}</span>
			</button>
			<Doodle index={index} />
		</li>
	)
}
