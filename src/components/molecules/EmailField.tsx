import { useState } from 'react'
import { isEmail } from '../../lib/rsvp'
import { TextField } from './TextField'

type Props = {
	value: string
	onChange: (value: string) => void
}

/**
 * The guest's email field. Once they leave it, a wrong address gets a note underneath,
 * which goes away as soon as the address is fixed.
 */
export function EmailField({ value, onChange }: Props) {
	const [left, setLeft] = useState(false)
	const wrong = left && value.trim() !== '' && !isEmail(value)
	return (
		<TextField
			label="Your email"
			name="email"
			type="email"
			autoComplete="email"
			placeholder="where we can reach you"
			value={value}
			onChange={onChange}
			onBlur={() => setLeft(true)}
			hint={wrong ? 'this email looks incomplete, like name@example.com' : undefined}
			warn
			line={1}
		/>
	)
}
