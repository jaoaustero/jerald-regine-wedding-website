import type { ReactNode } from 'react'
import { cycle, TINTS } from '../../lib/palette'
import { Doodle } from '../atoms/Doodle'
import { Polaroid } from './Polaroid'

/** A photo for the lightbox. One with a note can be turned over to read it. */
export type LargePhotoSpec = { src: string; alt: string; caption: string; focus?: string; when?: string; note?: string }

type Props = {
	photo: LargePhotoSpec
	/** Its place in the set, which picks its doodle. */
	index: number
	tape?: { width?: number; color: string; rotate: number }
	className?: string
	/** Extras drawn over the frame. */
	children?: ReactNode
}

/**
 * A photo at its largest, with a pen doodle beside it.
 */
export function LargePhoto({ photo, index, tape, className = '', children }: Props) {
	const { src, alt, caption, focus } = photo
	return (
		<Polaroid
			{...{ src, alt, caption, focus, tape }}
			tint={cycle(TINTS, index)}
			captionClass="text-[26px]"
			className={`px-3 pt-3 pb-2 shadow-[0_30px_60px_-20px_rgba(47,58,51,.6)] ${className}`}
		>
			<Doodle index={index} drawn />
			{children}
		</Polaroid>
	)
}
