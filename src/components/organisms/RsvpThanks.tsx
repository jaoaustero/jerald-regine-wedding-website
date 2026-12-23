import type { ReactNode } from 'react'
import { Bloom } from '../atoms/Bloom'
import { Button } from '../atoms/Button'
import { Perch } from '../atoms/Perch'

type Props = {
	title: string
	body: string
	/** Reopens the form. */
	onEdit: () => void
	/** Shown under the words, such as the guest's ticket. */
	children?: ReactNode
}

/**
 * What guests see after replying.
 */
export function RsvpThanks({ title, body, onEdit, children }: Props) {
	return (
		<div role="status" className="flex flex-col items-center gap-3.5 pt-5 pb-2.5 text-center">
			<Bloom className="sway size-[72px]" />
			<p className="relative m-0 font-hand text-[40px] leading-[1.1] text-balance text-rose">
				{title}
				<Perch />
			</p>
			<p className="m-0 max-w-[470px] text-balance">{body}</p>
			{children}
			<div className="mt-3 flex flex-wrap items-start justify-center gap-x-7 gap-y-2">
				<Button variant="text" onClick={onEdit} className="min-h-[52px]">
					Change my reply
				</Button>
			</div>
		</div>
	)
}
