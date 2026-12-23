import type { ReactNode } from 'react'
import { Button } from '../atoms/Button'

type Props = {
	/** Whether the form is filled in enough to submit. */
	ready: boolean
	/** Why the button is greyed out, shown under it until the form is ready. */
	hint: string
	/** Names the hint for screen readers; unique on the page. */
	hintId: string
	/** Greys the button out while the form is being sent. */
	busy?: boolean
	children: ReactNode
}

/**
 * A form's main button, greyed out with a short note under it until the form is ready.
 */
export function SubmitButton({ ready, hint, hintId, busy, children }: Props) {
	return (
		<div className="flex flex-col items-center gap-2">
			<Button type="submit" disabled={!ready || busy} aria-describedby={ready ? undefined : hintId}>
				{children}
			</Button>
			{!ready && (
				<p id={hintId} className="m-0 text-center font-hand text-xl text-sage">
					{hint}
				</p>
			)}
		</div>
	)
}
