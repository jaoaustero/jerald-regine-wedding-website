import type { CSSProperties, ReactNode } from 'react'
import { Picture } from '../atoms/Picture'
import { Tape } from '../atoms/Tape'

type Props = {
	src: string
	alt: string
	caption: string
	/** Which part to keep when the photo is cropped, such as "50% 0%" for the top. */
	focus?: string
	/** Placeholder colour while there is no picture. */
	tint: string
	/** Aspect ratio class for the picture. */
	ratio?: string
	/** Leave out for a photo that is held up some other way. */
	tape?: { width?: number; color: string; rotate: number }
	/** Size classes for the caption. */
	captionClass?: string
	className?: string
	style?: CSSProperties
	/** Extras drawn over the frame, such as a doodle. */
	children?: ReactNode
}

/**
 * A photo in a white frame with a handwritten caption, usually held up by a strip of tape.
 */
export function Polaroid({
	src,
	alt,
	caption,
	focus,
	tint,
	ratio = 'aspect-[4/5]',
	tape,
	captionClass = 'text-[22px]',
	className = '',
	style,
	children,
}: Props) {
	return (
		<figure className={`relative m-0 bg-card text-center ${className}`} style={style}>
			{tape && <Tape {...tape} />}
			<Picture src={src} alt={alt} tint={tint} focus={focus} className={ratio} />
			<figcaption className={`pt-1.5 font-hand leading-tight ${captionClass}`}>{caption}</figcaption>
			{children}
		</figure>
	)
}
