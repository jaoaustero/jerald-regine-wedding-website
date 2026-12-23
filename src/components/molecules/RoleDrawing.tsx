import type { ComponentType } from 'react'
import { useInView } from '../../hooks/useInView'
import { CoinBox } from '../atoms/illustrations/CoinBox'
import { LaceVeil } from '../atoms/illustrations/LaceVeil'
import { OpenBible } from '../atoms/illustrations/OpenBible'
import { RingPillow } from '../atoms/illustrations/RingPillow'
import { UnityCandles } from '../atoms/illustrations/UnityCandles'
import { UnityCord } from '../atoms/illustrations/UnityCord'

const LARGE = 'w-[202px]'
const SMALL = 'w-[124px]'

/** Each drawing by its name in entourage.json, with its size. */
const DRAWINGS: Record<string, [ComponentType<{ className?: string }>, string]> = {
	candle: [UnityCandles, LARGE],
	veil: [LaceVeil, LARGE],
	cord: [UnityCord, LARGE],
	rings: [RingPillow, SMALL],
	coins: [CoinBox, SMALL],
	bible: [OpenBible, SMALL],
}

/**
 * The drawing for a role, which moves while guests can see it. A name we have no drawing for shows nothing.
 */
export function RoleDrawing({ name }: { name: string }) {
	const [ref, seen] = useInView<HTMLSpanElement>()
	if (!(name in DRAWINGS)) return null
	const [Drawing, size] = DRAWINGS[name]
	return (
		<span ref={ref} className={`stage block ${seen ? 'on' : ''}`}>
			<Drawing className={size} />
		</span>
	)
}
