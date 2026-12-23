import { isParty } from '../../lib/entourage'
import { NameGroup } from './NameGroup'
import { PartyGroup } from './PartyGroup'

/** How wide a row is and when it wraps, by what is in it. */
const GRID = {
	three: 'max-w-[820px] grid-cols-[repeat(auto-fit,minmax(200px,1fr))]',
	two: 'max-w-[640px] grid-cols-[repeat(auto-fit,minmax(240px,1fr))]',
	party: 'max-w-[820px] grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))]',
}

type Props = {
	/** 2 or 3 groups side by side. */
	columns: number
	groups: { role: string; names: string[]; drawing?: string }[]
}

/**
 * A row of entourage groups that wraps on narrow screens.
 */
export function NameRow({ columns, groups }: Props) {
	const grid = groups.some((group) => isParty(group.drawing)) ? GRID.party : columns === 3 ? GRID.three : GRID.two
	return (
		<dl className={`rise m-0 grid w-full gap-x-7 gap-y-[34px] text-center ${grid}`}>
			{groups.map(({ role, names, drawing }, i) =>
				isParty(drawing) ? (
					<PartyGroup key={i} role={role} names={names} drawing={drawing} index={i} />
				) : (
					<NameGroup key={i} role={role} names={names} drawing={drawing} />
				),
			)}
		</dl>
	)
}
