import { useState } from 'react'
import { photos as content, site } from '../../content'
import { usePlaythings } from '../../context/Playthings'
import { usePileDrag } from '../../hooks/usePileDrag'
import { Button } from '../atoms/Button'
import { SectionHeading } from '../molecules/SectionHeading'
import { Sheet } from '../molecules/Sheet'
import { Lightbox } from './Lightbox'
import { PhotoPile } from './PhotoPile'

/** The words for the back of the photos. */
const TURN_TEXT = { ...content.back, monogram: site.couple.monogram }

/**
 * The prenup photos: drag them around, press one to see it large and turn it over.
 */
export function Photos() {
	const { photos } = content
	const { restore } = usePlaythings()
	const pile = usePileDrag()
	const [open, setOpen] = useState(-1)

	/** Sends the photos back to their places and drops the fallen objects back in. */
	const tidy = () => {
		pile.reset()
		restore()
	}
	/** Moves to the previous or next photo, wrapping around. */
	const step = (by: number) => setOpen((i) => (i + by + photos.length) % photos.length)

	return (
		<Sheet id="photos" titled tone="lilac" seed={12} className="flex flex-col items-center gap-16 px-4 pt-24 pb-[150px]">
			<SectionHeading id="photos" kicker={content.kicker} title={content.title}>
				<p className="m-0 text-sage">{content.hint}</p>
				<Button variant="hand" onClick={tidy}>
					{content.tidy}
				</Button>
			</SectionHeading>
			<PhotoPile photos={photos} nudgeText={content.nudge} pile={pile} onOpen={setOpen} />
			{open >= 0 && <Lightbox photos={photos} index={open} onClose={() => setOpen(-1)} onStep={step} turnText={TURN_TEXT} />}
		</Sheet>
	)
}
