import type { Address } from '../../hooks/useAddress'
import { Button } from '../atoms/Button'
import { ADDRESS_FORM } from './AddressSide'

export type AddressActionsText = { find: string; skip: string; change: string; help: string; again: string; browse: string }

type Props = {
	address: Address
	text: AddressActionsText
}

/**
 * What the guest can do at each step of writing their name on the envelope.
 */
export function AddressActions({ address, text }: Props) {
	const { step, lookup, rewrite, skip } = address
	if (step === 'write') {
		return (
			<div className="step-in mt-3 flex flex-col items-center gap-1">
				<Button type="submit" form={ADDRESS_FORM} className="max-sm:px-7!">
					{text.find}
				</Button>
				<Button variant="hand" onClick={skip}>
					{text.skip}
				</Button>
			</div>
		)
	}
	if (step === 'lost') {
		return (
			<div className="step-in flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
				<p className="mt-0.5 mb-2.5 basis-full text-balance text-sage">{text.help}</p>
				<Button onClick={rewrite} className="max-sm:px-7!">
					{text.again}
				</Button>
				<Button variant="hand" onClick={skip}>
					{text.browse}
				</Button>
			</div>
		)
	}
	if (step === 'look' || !lookup.guest) return null
	return (
		<Button variant="hand" onClick={rewrite} className="mt-1">
			{text.change}
		</Button>
	)
}
