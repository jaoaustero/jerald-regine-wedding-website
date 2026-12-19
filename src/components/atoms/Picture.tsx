import { asset } from '../../lib/asset'

type Props = {
  /** Path from a config file; empty shows a placeholder. */
  src: string
  alt: string
  /** Placeholder background colour. */
  tint: string
  /** Aspect ratio class, such as "aspect-[4/5]". */
  className?: string
}

/**
 * A photo from the config, or a tinted placeholder while its "src" is still empty.
 */
export function Picture({ src, alt, tint, className = '' }: Props) {
  if (src) {
    return <img src={asset(src)} alt={alt} draggable={false} className={`block w-full object-cover ${className}`} />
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
