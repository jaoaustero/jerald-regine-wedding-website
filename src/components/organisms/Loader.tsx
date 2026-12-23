import type { Ref } from 'react'
import { useGarden } from '../../hooks/useGarden'
import type { Stage } from '../../hooks/useIntro'
import { useTilt } from '../../hooks/useTilt'
import { PaperFolds } from '../atoms/PaperFolds'
import { Envelope } from '../molecules/Envelope'
import { Garden } from '../molecules/Garden'
import type { NudgeText } from '../molecules/HandNudge'
import { LoaderCaption } from '../molecules/LoaderCaption'
import { Petals } from '../molecules/Petals'
import { PlantHint } from '../molecules/PlantHint'

const STAGE_CLASS: Record<Stage, string> = {
	loading: '',
	ready: '',
	seal: 's-seal',
	open: 's-seal s-open',
	out: 's-seal s-open s-out',
	unfold: 's-seal s-open s-out s-unfold',
	done: '',
}

type Props = {
	stage: Stage
	/** Loading progress from 0 to 100. */
	pct: number
	couple: { first: string; second: string; monogram: string }
	/** The letter's note, the lines under the envelope, and the hint about planting flowers. */
	text: { note: string; waiting: string[]; ready: string; caption: string; nudge: NudgeText }
	/** Points at the letter inside the envelope. */
	letterRef: Ref<HTMLDivElement>
	/** Points at the folds that open around the letter. */
	foldsRef: Ref<HTMLDivElement>
	/** Opens the envelope when the guest presses the seal. */
	onOpen: () => void
}

/**
 * The opening screen: a sealed envelope among drifting petals, with flowers that
 * grow as the site loads and more wherever a guest presses. Once everything has
 * loaded it waits for the guest to press the seal; then the envelope opens, leaving
 * the letter to unfold over the whole screen and become the hero.
 */
export function Loader({ stage, pct, couple, text, letterRef, foldsRef, onOpen }: Props) {
	const waiting = stage === 'loading' || stage === 'ready'
	const tiltRef = useTilt<HTMLDivElement>()
	const garden = useGarden()
	return (
		<div
			ref={tiltRef}
			role="status"
			aria-label="Opening your invitation"
			onPointerDown={garden.plant}
			className={`loader fixed inset-0 z-[100] touch-manipulation overflow-hidden select-none ${STAGE_CLASS[stage]}`}
		>
			<Petals depth="back" />
			<div className="absolute inset-0 flex flex-col items-center justify-center gap-11 overflow-hidden">
				<Envelope couple={couple} note={text.note} pct={pct} settled={!waiting} letterRef={letterRef} onOpen={stage === 'ready' ? onOpen : undefined} />
				<LoaderCaption waiting={text.waiting} ready={text.ready} caption={text.caption} pct={pct} opening={!waiting} />
			</div>
			<Garden flowers={garden.flowers} />
			<Petals depth="front" />
			<PlantHint text={text.nudge} />
			{stage === 'unfold' && <PaperFolds foldsRef={foldsRef} />}
		</div>
	)
}
