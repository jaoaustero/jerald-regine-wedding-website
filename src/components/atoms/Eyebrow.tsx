import type { ReactNode } from 'react'

const SPACING = { tight: 'tracking-[.16em]', normal: 'tracking-[.2em]', wide: 'tracking-[.32em]' }

type Props = {
  /** The element to render, so the label keeps the right meaning in context. */
  as?: 'p' | 'span' | 'dt' | 'legend'
  spacing?: keyof typeof SPACING
  className?: string
  children: ReactNode
}

/**
 * A small, spaced-out capital label.
 */
export function Eyebrow({ as: Tag = 'p', spacing = 'normal', className = '', children }: Props) {
  return <Tag className={`m-0 text-xs font-medium text-sage uppercase ${SPACING[spacing]} ${className}`}>{children}</Tag>
}
