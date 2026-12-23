import { useLayoutEffect, useRef, type KeyboardEvent, type MouseEvent } from 'react'
import { useScrollLock } from '../../hooks/useScrollLock'
import { cycle, TAPE_COLORS } from '../../lib/palette'
import { ArrowIcon } from '../atoms/ArrowIcon'
import { LargePhoto, type LargePhotoSpec } from '../molecules/LargePhoto'
import { TurningPhoto, type TurnText } from '../molecules/TurningPhoto'

const ARROW =
	'absolute top-1/2 z-[2] -mt-[26px] flex size-[52px] items-center justify-center rounded-full border-0 bg-card shadow-[0_8px_18px_-10px_rgba(47,58,51,.6)]'

type Props = {
	photos: LargePhotoSpec[]
	/** Which photo is showing. */
	index: number
	onClose: () => void
	/** Called with -1 or 1 to move through the photos. */
	onStep: (by: number) => void
	/** Words for the back of the photos. Without them, or without a note, a photo cannot be turned over. */
	turnText?: TurnText
}

/**
 * One photo shown large in a dialog, with tape on top and arrows to move through the set.
 * A photo with a note can be turned over to read it.
 */
export function Lightbox({ photos, index, onClose, onStep, turnText }: Props) {
	const ref = useRef<HTMLDialogElement>(null)
	const photo = photos[index]
	useScrollLock(true)

	// Closing it just before it goes away lets the browser put the focus back on the photo that was pressed.
	useLayoutEffect(() => {
		const dialog = ref.current
		if (dialog && !dialog.open) dialog.showModal()
		return () => dialog?.close()
	}, [])

	/** Lets the arrow keys move through the photos. */
	const onKey = (e: KeyboardEvent) => {
		if (e.key === 'ArrowLeft') onStep(-1)
		if (e.key === 'ArrowRight') onStep(1)
	}
	/** Closes when the dark area around the photo is clicked. */
	const onBackdrop = (e: MouseEvent) => e.target === e.currentTarget && onClose()

	return (
		<dialog ref={ref} aria-label={`Photo ${index + 1} of ${photos.length}`} onCancel={onClose} onKeyDown={onKey} onClick={onBackdrop} className="lightbox">
			<button type="button" aria-label="Previous photo" onClick={() => onStep(-1)} className={`${ARROW} left-[max(8px,50%-300px)]`}>
				<ArrowIcon />
			</button>
			<button type="button" aria-label="Next photo" onClick={() => onStep(1)} className={`${ARROW} right-[max(8px,50%-300px)]`}>
				<ArrowIcon flip />
			</button>
			{turnText && photo.note ? (
				<TurningPhoto key={index} photo={photo} index={index} count={photos.length} text={turnText} />
			) : (
				<LargePhoto
					key={index}
					photo={photo}
					index={index}
					tape={{ width: 140, color: cycle(TAPE_COLORS, index), rotate: -3 }}
					className="lightbox-card z-[1] w-[min(420px,84vw,62svh)] -rotate-[1.5deg]"
				/>
			)}
			<button type="button" onClick={onClose} className="absolute top-4 right-4 z-[2] min-h-11 rounded-full border-0 bg-card px-5 font-hand text-[22px]">
				close
			</button>
		</dialog>
	)
}
