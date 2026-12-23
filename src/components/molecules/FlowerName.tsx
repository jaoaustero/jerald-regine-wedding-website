import type { ReactNode } from 'react'
import { WobblyLine } from '../atoms/WobblyLine'

/** The title hangs beside the name, so the names stay centred. The smallest phones have no room for that and show it below. */
const TITLE =
	'absolute top-0.5 left-full ml-3 font-hand text-[21px] leading-tight whitespace-nowrap text-rose-deep max-sm:ml-2 max-sm:text-[19px] max-[374px]:static max-[374px]:block'

type Props = {
	name: string
	/** What else they are called, such as "best man", written beside the name. */
	title?: string
	/** Their flower. */
	flower: ReactNode
	/** Whether it is their turn. */
	on: boolean
	/** Called when the guest points at the name. */
	onPoint: () => void
}

/**
 * Someone in the entourage with a flower of their own, as one item of a list. On their turn the
 * flower perks up and the name is underlined.
 */
export function FlowerName({ name, title, flower, on, onPoint }: Props) {
	return (
		<li onPointerEnter={onPoint} className={`flower-name flex min-h-10 items-center gap-3 font-serif text-[19px] leading-normal ${on ? 'on' : ''}`}>
			{flower}
			<span className="relative">
				<span className="relative">
					{name}
					<WobblyLine weight={1.6} className="underline-ink absolute -bottom-1 left-0 w-full" />
				</span>
				{title && <span className={TITLE}>{title}</span>}
			</span>
		</li>
	)
}
