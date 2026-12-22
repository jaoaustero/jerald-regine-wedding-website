import type { PileDrag } from '../../hooks/usePileDrag'
import { useNudge } from '../../hooks/useNudge'
import { pileHeight, pilePoint, pileSlot } from '../../lib/pile'
import { HandNudge, type NudgeText } from '../molecules/HandNudge'
import { PhotoCard } from '../molecules/PhotoCard'
import type { PlaythingSpec } from '../molecules/Plaything'
import { PlaythingSet } from '../molecules/PlaythingSet'

/** Photos the pointing hand visits, kept near the middle so its label stays on screen. */
const TOUR = [1, 4, 3, 7]
const SIZE = 'z-[8] w-[clamp(50px,7vw,92px)]'
const PLAYTHINGS: PlaythingSpec[] = [
	{ id: 'pile-dripper', kind: 'dripper', delay: -1, className: `top-[3%] right-0 ${SIZE}` },
	{ id: 'pile-pen', kind: 'pen', delay: -2.4, className: `top-[30%] left-0 ${SIZE}` },
	{ id: 'pile-lipstick', kind: 'lipstick', delay: -0.6, className: `top-[40%] left-[46%] ${SIZE}` },
	{ id: 'pile-sticky', kind: 'sticky', delay: -3.1, className: `top-[52%] right-[2%] ${SIZE}` },
	{ id: 'pile-filter', kind: 'filter', delay: -1.7, className: `top-[80%] left-[2%] ${SIZE}` },
	{ id: 'pile-tape', kind: 'tape', delay: -2.9, className: `top-[88%] left-[45%] ${SIZE}` },
	{ id: 'pile-pencil', kind: 'pencil', delay: -0.2, className: `-top-[5%] left-[30%] ${SIZE}` },
]

type Props = {
	photos: { src: string; alt: string; caption: string; focus?: string }[]
	/** Label on the pointing hand, for mouse and touch guests. */
	nudgeText: NudgeText
	/** Drag state from usePileDrag. */
	pile: PileDrag
	/** Called with a photo's index when it is pressed without dragging. */
	onOpen: (index: number) => void
}

/**
 * The photos as a loose overlapping pile, with little objects scattered on top.
 */
export function PhotoPile({ photos, nudgeText, pile, onOpen }: Props) {
	const nudge = useNudge(TOUR.filter((i) => i < photos.length))
	/** Classes for a photo that is being dragged, is on top, or is being pointed at. */
	const stateOf = (i: number) => (pile.dragging === i ? 'drag top' : `${pile.top === i ? 'top' : ''} ${nudge.index === i ? 'nudged' : ''}`)
	return (
		<div ref={nudge.ref} className="nudge-area pile relative w-full max-w-[860px]" style={{ height: pileHeight(photos.length) }}>
			<ul className="absolute inset-0 m-0 list-none p-0" onClickCapture={nudge.stop}>
				{photos.map((photo, i) => (
					<PhotoCard
						key={i}
						photo={photo}
						index={i}
						slot={pileSlot(i, photos.length)}
						offset={pile.offsets[i] ?? { x: 0, y: 0 }}
						state={stateOf(i)}
						handlers={pile.handlers(i)}
						onOpen={() => !pile.wasDrag() && onOpen(i)}
					/>
				))}
			</ul>
			<PlaythingSet items={PLAYTHINGS} />
			{nudge.index >= 0 && <HandNudge at={pilePoint(nudge.index, photos.length)} text={nudgeText} />}
		</div>
	)
}
