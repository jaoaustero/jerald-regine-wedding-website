import { useId, useState } from 'react'
import { cycle, TAPE_COLORS } from '../../lib/palette'
import { DogEar } from '../atoms/DogEar'
import { Tape } from '../atoms/Tape'
import { LargePhoto, type LargePhotoSpec } from './LargePhoto'
import { PhotoBack, type BackText } from './PhotoBack'

/** The words on the back, and on the button that turns the photo over and back again. */
export type TurnText = BackText & { turn: string; front: string }

type Props = {
	photo: LargePhotoSpec
	index: number
	/** How many photos there are in the set. */
	count: number
	text: TurnText
}

/**
 * A large photo with a note on its back. Pressing the photo, or the button under it, turns it over.
 */
export function TurningPhoto({ photo, index, count, text }: Props) {
	const [over, setOver] = useState(false)
	const noteId = useId()
	/** Turns the photo to its other side. */
	const turn = () => setOver((was) => !was)
	return (
		<div className="lightbox-card z-[1] flex flex-col items-center gap-6">
			<div className="turning relative w-[min(420px,84vw,56svh)] -rotate-[1.5deg]">
				<div className={`turning-card ${over ? 'over' : ''}`}>
					<div aria-hidden={over} className="turning-side">
						<LargePhoto photo={photo} index={index} className="turning-front">
							<DogEar />
						</LargePhoto>
					</div>
					<PhotoBack noteId={noteId} place={`${index + 1} of ${count}`} when={photo.when ?? ''} note={photo.note ?? ''} text={text} showing={over} />
				</div>
				<button type="button" tabIndex={-1} aria-hidden="true" onClick={turn} className="absolute inset-0 size-full border-0 bg-transparent" />
				<Tape width={140} color={cycle(TAPE_COLORS, index)} />
			</div>
			<button
				type="button"
				onClick={turn}
				aria-describedby={over ? noteId : undefined}
				className="min-h-11 -rotate-2 border-0 bg-butter px-6 font-hand text-2xl leading-none shadow-[0_8px_16px_-10px_rgba(47,58,51,.7)]"
			>
				{over ? text.front : text.turn}
			</button>
		</div>
	)
}
