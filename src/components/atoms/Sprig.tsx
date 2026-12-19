type Props = {
  /** Size and position classes. */
  className?: string
  /** Mirrors the stem so it leans the other way. */
  flip?: boolean
  /** Offsets the sway so neighbouring stems don't move in step, in seconds. */
  delay?: number
}

/**
 * A swaying flower stem, used as decoration at the sides of a section.
 */
export function Sprig({ className = '', flip = false, delay = 0 }: Props) {
  return (
    <svg
      aria-hidden="true"
      className={`sway pointer-events-none absolute aspect-[220/300] ${className}`}
      style={{ scale: flip ? '-1 1' : undefined, animationDelay: delay ? `${delay}s` : undefined }}
    >
      <use href="#sprig" />
    </svg>
  )
}
