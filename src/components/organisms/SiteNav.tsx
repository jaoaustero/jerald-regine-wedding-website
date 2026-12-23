import { useCallback, useState } from 'react'
import { useDismiss } from '../../hooks/useDismiss'
import { Hashtag } from '../atoms/Hashtag'
import { SectionLink } from '../atoms/SectionLink'
import { MenuList } from '../molecules/MenuList'
import { MenuToggle } from '../molecules/MenuToggle'

type Props = {
	/** Short mark shown at the left, such as "J & R". */
	mark: string
	/** Wedding hashtag, shown in the middle. Phones have no room for it; the invitation shows it there. */
	hashtag: string
	items: { label: string; target: string }[]
}

/**
 * The top bar: the couple's mark, their hashtag and a menu that drops down as a taped card.
 */
export function SiteNav({ mark, hashtag, items }: Props) {
	const [open, setOpen] = useState(false)
	const close = useCallback(() => setOpen(false), [])
	const ref = useDismiss<HTMLDivElement>(open, close)
	return (
		<nav aria-label="Sections" className="relative z-40 flex w-full max-w-[1120px] items-center justify-between gap-3">
			<SectionLink target="top" className="reveal py-2.5 font-serif text-[22px] italic no-underline">
				{mark}
			</SectionLink>
			<p className="reveal absolute top-1/2 left-1/2 m-0 hidden -translate-1/2 sm:block">
				<Hashtag tag={hashtag} className="text-[28px]" />
			</p>
			<div ref={ref} className="reveal relative">
				<MenuToggle open={open} onToggle={() => setOpen((v) => !v)} />
				{open && <MenuList items={items} onNavigate={close} />}
			</div>
		</nav>
	)
}
