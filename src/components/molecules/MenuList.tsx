import { TAPE_COLORS } from '../../lib/palette'
import { SectionLink } from '../atoms/SectionLink'
import { Tape } from '../atoms/Tape'

type Props = {
  items: { label: string; target: string }[]
  /** Called after a link is chosen. */
  onNavigate: () => void
}

/**
 * The dropdown menu: a taped paper card listing the page's sections.
 */
export function MenuList({ items, onNavigate }: Props) {
  return (
    <div id="site-menu" className="menu absolute top-[66px] right-0 w-[230px] rotate-[1.5deg] bg-card px-[26px] pt-[30px] pb-[22px] text-left shadow-[0_22px_40px_-22px_rgba(47,58,51,.5)]">
      <Tape width={96} color={TAPE_COLORS[3]} />
      <ul className="m-0 list-none p-0">
        {items.map((item) => (
          <li key={item.target}>
            <SectionLink target={item.target} onNavigate={onNavigate} className="block p-1.5 font-serif text-[22px] leading-snug italic no-underline">
              {item.label}
            </SectionLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
