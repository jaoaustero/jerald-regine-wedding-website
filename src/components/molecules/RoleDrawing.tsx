import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { CoinBox } from '../atoms/illustrations/CoinBox'
import { FamilyNest } from '../atoms/illustrations/FamilyNest'
import { LaceVeil } from '../atoms/illustrations/LaceVeil'
import { MarriageContract } from '../atoms/illustrations/MarriageContract'
import { OpenBible } from '../atoms/illustrations/OpenBible'
import { RingPillow } from '../atoms/illustrations/RingPillow'
import { UnityCandles } from '../atoms/illustrations/UnityCandles'
import { UnityCord } from '../atoms/illustrations/UnityCord'

const LARGE = 'w-[202px]'
const MEDIUM = 'w-[180px]'
const SMALL = 'w-[124px]'

/** Each drawing by its name in entourage.json. Some look different in the next place of the row. */
const DRAWINGS: Record<string, (index: number) => ReactNode> = {
	'groom-nest': () => <FamilyNest of="groom" className={MEDIUM} />,
	'bride-nest': () => <FamilyNest of="bride" className={MEDIUM} />,
	quill: (index) => <MarriageContract turn={index} className={MEDIUM} />,
	candle: () => <UnityCandles className={LARGE} />,
	veil: () => <LaceVeil className={LARGE} />,
	cord: () => <UnityCord className={LARGE} />,
	rings: () => <RingPillow className={SMALL} />,
	coins: () => <CoinBox className={SMALL} />,
	bible: () => <OpenBible className={SMALL} />,
}

type Props = {
	name: string
	/** The place of its group in the row. */
	index: number
}

/**
 * The drawing for a role, which moves while guests can see it. A name we have no drawing for shows nothing.
 */
export function RoleDrawing({ name, index }: Props) {
	const [ref, seen] = useInView<HTMLSpanElement>()
	if (!(name in DRAWINGS)) return null
	return (
		<span ref={ref} className={`stage block ${seen ? 'on' : ''}`}>
			{DRAWINGS[name](index)}
		</span>
	)
}
