import { useState } from 'react'
import { attire } from '../../content'
import { Eyebrow } from '../atoms/Eyebrow'
import { Sprig } from '../atoms/Sprig'
import { SectionHeading } from '../molecules/SectionHeading'
import { Sheet } from '../molecules/Sheet'
import { Swatch } from '../molecules/Swatch'
import { Lightbox } from './Lightbox'
import { OutfitBoard } from './OutfitBoard'

/**
 * Flower stems at both sides of the section.
 */
function AttireFlowers() {
	return (
		<>
			<Sprig className="top-[130px] left-[max(-24px,5vw-60px)] -z-[1] w-[clamp(96px,15vw,230px)]" />
			<Sprig flip delay={-2} className="top-[46%] right-[max(-24px,5vw-60px)] -z-[1] w-[clamp(96px,15vw,230px)]" />
			<Sprig delay={-3.4} className="bottom-[70px] left-[max(-16px,9vw-60px)] -z-[1] w-[clamp(80px,11vw,170px)]" />
			<Sprig flip delay={-1} className="top-[90px] right-[max(-16px,10vw-60px)] -z-[1] w-[clamp(70px,9vw,140px)]" />
		</>
	)
}

/**
 * What to wear: the colour palette, outfit ideas (press one to see it large) and a few notes.
 */
export function Attire() {
	const looks = attire.inspo
	const [open, setOpen] = useState(-1)
	/** Moves to the previous or next look, wrapping around. */
	const step = (by: number) => setOpen((i) => (i + by + looks.length) % looks.length)

	return (
		<Sheet id="attire" titled tone="blush" seed={16} className="flex flex-col items-center gap-11 px-6 pt-24 pb-[120px]">
			<AttireFlowers />
			<SectionHeading id="attire" kicker={attire.kicker} title={attire.title} className="max-w-[620px]">
				<p className="mt-1.5 mb-0">{attire.intro}</p>
			</SectionHeading>
			<ul aria-label="Colour palette" className="rise m-0 flex list-none flex-wrap justify-center gap-x-[30px] gap-y-4 p-0">
				{attire.palette.map((shade) => (
					<Swatch key={shade.name} {...shade} />
				))}
			</ul>
			<OutfitBoard looks={looks} onOpen={setOpen} />
			{open >= 0 && <Lightbox photos={looks} index={open} onClose={() => setOpen(-1)} onStep={step} />}
			<dl className="rise m-0 flex flex-wrap justify-center gap-x-10 gap-y-2 text-center">
				{attire.notes.map((note) => (
					<div key={note.label}>
						<Eyebrow as="dt">{note.label}</Eyebrow>
						<dd className="m-0 font-hand text-2xl leading-snug">{note.text}</dd>
					</div>
				))}
			</dl>
		</Sheet>
	)
}
