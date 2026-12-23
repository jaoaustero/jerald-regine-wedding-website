import { Eyebrow } from '../atoms/Eyebrow'
import { WobblyLine } from '../atoms/WobblyLine'

type Props = {
	label: string
	name: string
	value: string
	onChange: (value: string) => void
	placeholder: string
	type?: 'text' | 'email'
	autoComplete?: string
	/** Renders a textarea instead of a single line. */
	multiline?: boolean
	/** Which hand-drawn underline to use. */
	line?: number
	/** Puts the cursor in the field when it appears. */
	autoFocus?: boolean
	onBlur?: () => void
	/** A short handwritten note under the line, such as whether a name was found. */
	hint?: string
	/** Shows the hint in the warning colour. */
	warn?: boolean
}

/**
 * A handwriting-style form field sitting on a hand-drawn line.
 */
export function TextField({
	label,
	name,
	value,
	onChange,
	placeholder,
	type = 'text',
	autoComplete,
	multiline,
	line = 0,
	autoFocus,
	onBlur,
	hint,
	warn,
}: Props) {
	const hintId = `${name}-hint`
	const shared = {
		name,
		value,
		placeholder,
		autoFocus,
		onBlur,
		required: !multiline,
		'aria-invalid': warn && hint ? true : undefined,
		'aria-describedby': hint ? hintId : undefined,
	}
	return (
		<label className="flex flex-col gap-0.5">
			<Eyebrow as="span" spacing="tight">
				{label}
			</Eyebrow>
			{multiline ? (
				<textarea className="field resize-y" rows={2} {...shared} onChange={(e) => onChange(e.target.value)} />
			) : (
				<input className="field" type={type} autoComplete={autoComplete} {...shared} onChange={(e) => onChange(e.target.value)} />
			)}
			<WobblyLine className="field-line w-full" variant={line} weight={1.3} />
			{hint && (
				<span id={hintId} aria-live="polite" className={`pt-1 font-hand text-xl leading-snug ${warn ? 'text-rose-deep' : 'text-sage'}`}>
					{hint}
				</span>
			)}
		</label>
	)
}
