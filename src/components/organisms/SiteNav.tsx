import { useCallback, useState } from 'react'
import { useDismiss } from '../../hooks/useDismiss'
import { SectionLink } from '../atoms/SectionLink'
import { MenuList } from '../molecules/MenuList'
import { MenuToggle } from '../molecules/MenuToggle'

type Props = {
  /** Short mark shown at the left, such as "J & R". */
  mark: string
  items: { label: string; target: string }[]
}

/**
 * The top bar: the couple's mark and a menu that drops down as a taped card.
 */
export function SiteNav({ mark, items }: Props) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const ref = useDismiss<HTMLDivElement>(open, close)
  return (
    <nav aria-label="Sections" className="relative z-40 flex w-full max-w-[1120px] items-center justify-between gap-3">
      <SectionLink target="top" className="py-2.5 font-serif text-[22px] italic no-underline">
        {mark}
      </SectionLink>
      <div ref={ref} className="relative">
        <MenuToggle open={open} onToggle={() => setOpen((v) => !v)} />
        {open && <MenuList items={items} onNavigate={close} />}
      </div>
    </nav>
  )
}
