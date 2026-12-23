import type { CSSProperties } from 'react'
import { useBrush } from '../../hooks/useBrush'
import type { Paint } from '../../hooks/usePaint'
import { cycle, TINTS } from '../../lib/palette'
import { Peg } from '../atoms/Peg'
import { Polaroid } from './Polaroid'

const TILTS = [-1, 0.8, -0.5, 1, -0.9, 0.6]
/** The photo's paper before it is given a colour. */
const WHITE = '#FFFEFB'

export type Look = { src: string; alt: string; caption: string; focus?: string }

type Props = {
	look: Look
	/** Its place among all the photos. */
	index: number
	/** How far from the middle of its rope it hangs, counted in photos. */
	x: number
	/** The colours it can be given, and which it has. */
	palette: string[]
	paint: Paint
	/** Called when it is pressed. */
	onOpen: () => void
}

/**
 * An outfit photo pegged to the rope, as one item of a list. It moves with the wind and when the
 * mouse brushes past. When a colour is picked, that runs down over its paper.
 */
export function HangingPhoto({ look, index, x, palette, paint, onOpen }: Props) {
	const brush = useBrush()
	return (
		<li {...brush} className="on-rope hanging relative w-(--apart) flex-none px-3" style={{ '--x': x, '--i': index } as CSSProperties}>
			<button
				type="button"
				aria-label={`Outfit idea ${index + 1}, ${look.caption}: press to open`}
				onClick={onOpen}
				className="mt-6 block w-full cursor-pointer border-0 bg-transparent p-0"
			>
				<Polaroid
					{...look}
					ratio="aspect-[3/4]"
					tint={cycle(TINTS, index)}
					className="isolate px-2.5 pt-2.5 pb-1.5 shadow-[0_16px_28px_-16px_rgba(47,58,51,.5)]"
					style={{ background: palette[paint.was] ?? WHITE, rotate: `${cycle(TILTS, index)}deg` }}
				>
					<span
						key={paint.coats}
						aria-hidden="true"
						className="wash absolute inset-0 -z-[1]"
						style={{ background: palette[paint.now] ?? WHITE, animationDelay: `${(index * 0.13).toFixed(2)}s` }}
					/>
				</Polaroid>
			</button>
			<Peg color={palette[paint.now] ?? cycle(palette, index * 2)} className="absolute top-0 left-1/2 -ml-[8.5px] w-[17px]" />
		</li>
	)
}
