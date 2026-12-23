import type { AddressStep } from '../../hooks/useAddress'
import { Dragonfly } from '../atoms/Dragonfly'
import { PostageStamp } from '../atoms/illustrations/PostageStamp'

type Props = {
	step: AddressStep
	/** The letters on the stamp. */
	monogram: string
	/** What the dragonfly says when it has to hold on to the stamp. */
	keep: string
}

/**
 * The dragonfly that brings the stamp once the guest's name is found, and leaves without it. If the
 * name is not on the list it waits beside the envelope, stamp in hand.
 */
export function StampCourier({ step, monogram, keep }: Props) {
	if (step !== 'bring' && step !== 'stamped' && step !== 'lost') return null
	return (
		<div aria-hidden="true" data-flying className={`courier courier-${step} stamp-place pointer-events-none z-[6]`}>
			<div className="courier-hover relative aspect-[88/112]">
				{step !== 'stamped' && <PostageStamp monogram={monogram} />}
				<Dragonfly className="courier-art absolute bottom-[79%] left-[-42%] w-[136%] overflow-visible" />
			</div>
			{step === 'lost' && <p className="courier-words m-0 mt-3 font-hand text-2xl leading-[1.15] text-balance text-sage max-lg:hidden">{keep}</p>}
		</div>
	)
}
