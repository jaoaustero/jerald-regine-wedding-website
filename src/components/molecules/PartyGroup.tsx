import { useInView } from '../../hooks/useInView'
import { useRollCall } from '../../hooks/useRollCall'
import type { Group, PartyDrawing } from '../../lib/entourage'
import { cycle, POSY } from '../../lib/palette'
import { Bloom } from '../atoms/Bloom'
import { Boutonniere } from '../atoms/Boutonniere'
import { Eyebrow } from '../atoms/Eyebrow'
import { BridalBouquet } from '../atoms/illustrations/BridalBouquet'
import { SuitJacket } from '../atoms/illustrations/SuitJacket'
import { FlowerName } from './FlowerName'

/** How long the first name of the first group waits, and how much longer that of the next group, in ms. */
const BEAT = 1300

type Props = Pick<Group, 'role' | 'names' | 'titles'> & {
	/** A jacket whose flower changes with each name, or a bouquet with a flower for each. */
	drawing: PartyDrawing
	/** Its place in the row. Groups side by side call their names in turn. */
	index: number
}

/**
 * The groomsmen or the bridesmaids, as one entry of a description list. Each of them has a
 * flower, and as their name is called, or pointed at, that flower stands out in the drawing.
 */
export function PartyGroup({ role, names, titles, drawing, index }: Props) {
	const [ref, seen] = useInView<HTMLDivElement>()
	const { picked, point } = useRollCall(names.length, seen, BEAT * (index + 1))
	const jacket = drawing === 'jacket'
	const Flower = jacket ? Boutonniere : Bloom
	return (
		<div ref={ref} className={`stage flex min-w-0 flex-col items-center gap-2.5 ${seen ? 'on' : ''}`}>
			<dt className="flex flex-col items-center gap-2.5">
				{jacket ? <SuitJacket picked={picked} className="w-[248px]" /> : <BridalBouquet count={names.length} picked={picked} className="w-[248px]" />}
				<Eyebrow as="span">{role}</Eyebrow>
			</dt>
			<dd className="m-0">
				<ul className="m-0 list-none p-0 text-left">
					{names.map((name, i) => (
						<FlowerName
							key={i}
							name={name}
							title={titles?.[name]}
							flower={<Flower color={cycle(POSY, i)} className={jacket ? 'h-8 w-7' : 'size-7'} />}
							on={i === picked}
							onPoint={() => point(i)}
						/>
					))}
				</ul>
			</dd>
		</div>
	)
}
