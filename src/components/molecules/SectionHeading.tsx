import type { ReactNode } from 'react'
import { Perch } from '../atoms/Perch'

type Props = {
	/** Id of the section this heads; the title gets the id "<id>-title". */
	id: string
	/** Short handwritten line above the title. */
	kicker: string
	title: string
	className?: string
	/** Extra lines under the title, such as a hint. */
	children?: ReactNode
}

/**
 * The handwritten kicker and serif title at the top of a section.
 */
export function SectionHeading({ id, kicker, title, className = '', children }: Props) {
	return (
		<header className={`rise flex flex-col items-center gap-1.5 text-center ${className}`}>
			<p className="relative m-0 font-hand text-[28px] leading-tight text-rose-deep">
				{kicker}
				<Perch />
			</p>
			<h2 id={`${id}-title`} className="m-0 font-serif text-[clamp(34px,4.4vw,52px)] leading-tight font-normal">
				{title}
			</h2>
			{children}
		</header>
	)
}
