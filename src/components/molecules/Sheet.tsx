import type { ReactNode } from 'react'
import { useStickyTop } from '../../hooks/useStickyTop'
import { TONES, type Tone } from '../../lib/palette'
import { TornEdge } from '../atoms/TornEdge'

type Props = {
  as?: 'section' | 'header' | 'footer'
  id?: string
  /** Names the section for screen readers when it has no visible heading. */
  label?: string
  /** Set when the sheet holds a SectionHeading; links the two for screen readers. */
  titled?: boolean
  tone: Tone
  /** Any whole number; gives this sheet its own torn edge. */
  seed: number
  /** Hide the torn edge, for the first sheet on the page. */
  flat?: boolean
  className?: string
  children: ReactNode
}

/**
 * One sheet of paper. It sticks once its bottom reaches the bottom of the
 * screen, so the next sheet slides up over it.
 */
export function Sheet({ as = 'section', id, label, titled, tone, seed, flat, className = '', children }: Props) {
  const [ref, top] = useStickyTop<HTMLElement>()
  const Tag = as as 'section'
  return (
    <Tag
      ref={ref}
      id={id}
      data-sheet
      aria-label={label}
      aria-labelledby={titled && id ? `${id}-title` : undefined}
      className={`sticky ${className}`}
      style={{ top, background: TONES[tone] }}
    >
      {!flat && <TornEdge color={TONES[tone]} seed={seed} />}
      {children}
    </Tag>
  )
}
