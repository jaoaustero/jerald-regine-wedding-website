import type { Ref } from 'react'
import { useAddress, type Address, type AddressStep } from '../../hooks/useAddress'
import { useGarden } from '../../hooks/useGarden'
import type { Stage } from '../../hooks/useIntro'
import { useTilt } from '../../hooks/useTilt'
import { seatsSaved } from '../../lib/guests'
import { PaperFolds } from '../atoms/PaperFolds'
import { AddressActions, type AddressActionsText } from '../molecules/AddressActions'
import type { AddressSideText } from '../molecules/AddressSide'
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

/** The line under the envelope at each step, unless the site is still loading or the envelope opens. */
const LINE_AT: Record<AddressStep, string> = { write: 'ask', look: 'looking', bring: 'found', stamped: 'found', lost: 'lost', turned: 'ready' }

type Props = {
	stage: Stage
	/** Loading progress from 0 to 100. */
	pct: number
	couple: { first: string; second: string; monogram: string }
	/** The letter's note, the lines under the envelope, the words for writing the name, and the hint about planting flowers. */
	text: {
		note: string
		waiting: string[]
		ready: string
		caption: string
		nudge: NudgeText
		address: AddressSideText & AddressActionsText & Record<'ask' | 'looking' | 'found' | 'lost' | 'keep', string>
	}
	/** Points at the letter inside the envelope. */
	letterRef: Ref<HTMLDivElement>
	/** Points at the folds that open around the letter. */
	foldsRef: Ref<HTMLDivElement>
	/** Opens the envelope when the guest presses the seal. */
	onOpen: () => void
}

/**
 * Tells which line belongs under the envelope now.
 */
function momentOf(stage: Stage, { step, asking }: Address): string {
	if (stage !== 'loading' && stage !== 'ready') return 'opening'
	const idle = step === 'write' ? !asking : step === 'turned' && stage === 'loading'
	return idle ? 'waiting' : LINE_AT[step]
}

/**
 * The opening screen: an envelope among drifting petals, with flowers that grow as the site loads
 * and more wherever a guest presses. The guest writes their name on it, which we look up in the
 * guest list, and the envelope turns over. Once the site has loaded and the seal is pressed it
 * opens, leaving the letter to unfold over the whole screen and become the hero.
 */
export function Loader({ stage, pct, couple, text, letterRef, foldsRef, onOpen }: Props) {
	const tiltRef = useTilt<HTMLElement>()
	const garden = useGarden()
	const address = useAddress(stage !== 'loading')
	const moment = momentOf(stage, address)
	const opening = moment === 'opening'
	const { ask, looking, found, lost } = text.address
	const { guest } = address.lookup
	const lines = { ask, looking, found: guest ? found.replace('{seats}', seatsSaved(guest)) : '', lost, ready: text.ready, opening: text.caption }
	return (
		<section
			ref={tiltRef}
			aria-label="Your invitation"
			onPointerDown={garden.plant}
			className={`loader fixed inset-0 z-[100] touch-manipulation overflow-hidden select-none ${STAGE_CLASS[stage]}`}
		>
			<Petals depth="back" />
			<div className="loader-scene absolute inset-0 flex flex-col items-center justify-center gap-(--gap) overflow-hidden">
				<Envelope
					{...{ couple, address, pct, letterRef }}
					note={text.note}
					text={text.address}
					settled={opening}
					onOpen={stage === 'ready' && moment === 'ready' ? onOpen : undefined}
				/>
				<LoaderCaption waiting={text.waiting} lines={lines} moment={moment} pct={pct}>
					{!opening && <AddressActions address={address} text={text.address} />}
				</LoaderCaption>
			</div>
			<Garden flowers={garden.flowers} />
			<Petals depth="front" />
			<PlantHint text={text.nudge} />
			{stage === 'unfold' && <PaperFolds foldsRef={foldsRef} />}
		</section>
	)
}
