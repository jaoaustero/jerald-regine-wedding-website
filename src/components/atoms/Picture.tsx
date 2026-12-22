import { asset } from '../../lib/asset'

type Props = {
	/** Path from a config file; empty shows a placeholder. */
	src: string
	alt: string
	/** Placeholder background colour. */
	tint: string
	/** Which part to keep when the photo is cropped, such as "50% 0%" for the top. */
	focus?: string
	/** Aspect ratio class, such as "aspect-[4/5]". */
	className?: string
}

/**
 * A photo from the config, or a tinted placeholder while its "src" is still empty.
 */
export function Picture({ src, alt, tint, focus, className = '' }: Props) {
	if (src) {
		return <img src={asset(src)} alt={alt} draggable={false} className={`block w-full object-cover ${className}`} style={{ objectPosition: focus }} />
	}
	return (
		<span
			role="img"
			aria-label={alt}
			className={`flex w-full items-center justify-center px-2 text-center font-sans text-[13px] text-sage ${className}`}
			style={{ background: tint }}
		>
			{alt}
		</span>
	)
}
