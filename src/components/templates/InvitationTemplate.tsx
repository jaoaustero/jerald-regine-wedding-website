import type { ReactNode } from 'react'
import { SvgDefs } from '../atoms/SvgDefs'

type Props = {
  /** Shown over everything, such as the opening envelope. */
  overlay?: ReactNode
  /** The first sheet, holding the site navigation. */
  header: ReactNode
  /** The content sheets, in page order. */
  children: ReactNode
  footer: ReactNode
}

/**
 * The page frame: a stack of paper sheets between a header and a footer. It
 * clips sideways overflow without creating a scroll box, so the sheets can stick.
 */
export function InvitationTemplate({ overlay, header, children, footer }: Props) {
  return (
    <div className="relative overflow-clip">
      <SvgDefs />
      {overlay}
      {header}
      <main className="contents">{children}</main>
      {footer}
    </div>
  )
}
