import { Eyebrow } from '../atoms/Eyebrow'
import { RoleDrawing } from './RoleDrawing'

type Props = {
	role: string
	names: string[]
	/** The drawing above the role, by its name in entourage.json. */
	drawing?: string
	/** Its place in the row. */
	index: number
}

/**
 * A role and the people who hold it, as one entry of a description list.
 */
export function NameGroup({ role, names, drawing, index }: Props) {
	return (
		<div className="flex min-w-0 flex-col items-center gap-1.5">
			<dt className="flex flex-col items-center gap-2.5">
				{drawing && <RoleDrawing name={drawing} index={index} />}
				<Eyebrow as="span">{role}</Eyebrow>
			</dt>
			{names.map((name, i) => (
				<dd key={i} className="m-0 font-serif text-[19px] leading-normal">
					{name}
				</dd>
			))}
		</div>
	)
}
