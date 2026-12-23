import { TextField } from './TextField'

type Props = {
	/** One name per extra seat. */
	names: string[]
	onChange: (index: number, name: string) => void
}

/**
 * A full-name field for each person coming with the guest.
 */
export function CompanionFields({ names, onChange }: Props) {
	if (!names.length) return null
	return (
		<fieldset className="m-0 flex flex-col gap-5 border-0 p-0">
			<legend className="sr-only">Who is coming with you</legend>
			{names.map((name, i) => (
				<TextField
					key={i}
					label={`Guest ${i + 2}, full name`}
					name={`companion-${i}`}
					autoComplete="off"
					placeholder="their full name"
					value={name}
					onChange={(v) => onChange(i, v)}
					line={(i + 1) % 3}
				/>
			))}
		</fieldset>
	)
}
