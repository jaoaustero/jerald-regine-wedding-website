import type { ReactNode } from 'react'

type Props = {
	first: string
	second: string
	/** Something small that sits on the ampersand, such as a butterfly. */
	onAmpersand?: ReactNode
}

/**
 * Two names joined by a rose italic ampersand. Renders inline; wrap it in the
 * element that sets the size. Each word is marked with data-word so the opening
 * animation can move it.
 */
export function CoupleNames({ first, second, onAmpersand }: Props) {
	return (
		<>
			<span data-word>{first}</span>{' '}
			<span data-word className="relative text-rose italic">
				&amp;
				{onAmpersand}
			</span>{' '}
			<span data-word>{second}</span>
		</>
	)
}
