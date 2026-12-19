import type { MouseEvent, ReactNode } from 'react'
import { scrollToSection } from '../../lib/scroll'

type Props = {
  /** Id of the section to scroll to. */
  target: string
  className?: string
  /** Called after the scroll starts, for example to close a menu. */
  onNavigate?: () => void
  children: ReactNode
}

/**
 * A link that scrolls smoothly to one of the page's sections.
 */
export function SectionLink({ target, className = '', onNavigate, children }: Props) {
  /** Scrolls to the section instead of letting the browser jump. */
  const go = (e: MouseEvent) => {
    e.preventDefault()
    scrollToSection(target)
    onNavigate?.()
  }
  return (
    <a href={`#${target}`} onClick={go} className={className}>
      {children}
    </a>
  )
}
