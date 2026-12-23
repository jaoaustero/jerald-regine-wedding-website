import type { CSSProperties } from 'react'
import { useInView } from '../../hooks/useInView'
import { useLean } from '../../hooks/useLean'
import type { Paint } from '../../hooks/usePaint'
import { cycle } from '../../lib/palette'
import { BlownPetals } from '../atoms/BlownPetals'
import { Pennant } from '../atoms/Pennant'
import { Rope } from '../atoms/Rope'
import { HangingPhoto, type Look } from '../molecules/HangingPhoto'
import { SwipeHint } from '../molecules/SwipeHint'

/** How many photos hang from one piece of rope. */
const PER_ROPE = 3
/** Where flags hang, counted in photos from the middle of the rope. */
const FLAGS_AT = [-1.86, -1.62, 1.62, 1.86]

type Props = {
	looks: Look[]
	/** The colours of the palette, and which of them the line has now. */
	palette: string[]
	paint: Paint
	/** What the hint below the line says where it can be swiped along. */
	swipe: string
	/** Called with a photo's place when it is pressed. */
	onOpen: (index: number) => void
}

/**
 * Outfit photos pegged to a rope, swinging in the wind. On a wide screen there are three to a
 * rope, with flags beside them. On a narrow one the ropes join into one long line to swipe along.
 */
export function OutfitLine({ looks, palette, paint, swipe, onOpen }: Props) {
	const [ref, seen] = useInView<HTMLDivElement>(0.2)
	const lineRef = useLean<HTMLDivElement>()
	const starts = looks.map((_, i) => i).filter((i) => i % PER_ROPE === 0)
	return (
		<div ref={ref} className={`stage relative -mx-6 self-stretch ${seen ? 'on' : ''}`}>
			<div ref={lineRef} className="line flex max-md:px-[30px] max-md:pb-8 md:flex-col md:gap-3">
				{starts.map((start, row) => {
					const photos = looks.slice(start, start + PER_ROPE)
					return (
						<div key={start} className="line-row relative flex-none" style={{ '--n': photos.length } as CSSProperties}>
							<Rope first={row === 0} last={start + PER_ROPE >= looks.length} />
							<ul className="relative m-0 flex list-none items-start justify-center p-0">
								{photos.map((look, i) => (
									<HangingPhoto
										key={i}
										{...{ look, palette, paint }}
										index={start + i}
										x={i - (photos.length - 1) / 2}
										onOpen={() => onOpen(start + i)}
									/>
								))}
							</ul>
							{FLAGS_AT.map((x, i) => (
								<Pennant key={x} x={x} lead={(row * 4 + i) * 1.3} color={palette[paint.now] ?? cycle(palette, (row * 4 + i) * 3 + 1)} />
							))}
						</div>
					)
				})}
			</div>
			{looks.length > 1 && <SwipeHint text={swipe} className="md:hidden" />}
			<BlownPetals />
		</div>
	)
}
