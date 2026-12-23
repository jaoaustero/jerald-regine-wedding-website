import type { Ref } from 'react'
import { site } from '../../content'
import { Sprig } from '../atoms/Sprig'
import { Invitation } from '../molecules/Invitation'
import type { PlaythingSpec } from '../molecules/Plaything'
import { PlaythingSet } from '../molecules/PlaythingSet'
import { ScrollHint } from '../molecules/ScrollHint'
import { Sheet } from '../molecules/Sheet'
import { TearOffCalendar } from '../molecules/TearOffCalendar'
import { SiteNav } from './SiteNav'

const PLAYTHINGS: PlaythingSpec[] = [
	{ id: 'hero-dripper', kind: 'dripper', className: 'reveal reveal-pop top-[92px] left-[5%] z-[3] sm:top-[190px] sm:left-[7%] w-[clamp(58px,8vw,112px)]' },
	{
		id: 'hero-bloom',
		kind: 'bloom-pink',
		delay: -1.4,
		className: 'reveal reveal-pop top-[88px] left-[30%] z-[3] sm:top-[118px] sm:left-[25%] w-[clamp(46px,5vw,70px)]',
	},
	{
		id: 'hero-lipstick',
		kind: 'lipstick',
		delay: -2.2,
		className: 'reveal reveal-pop top-[86px] right-[30%] z-[3] sm:top-[150px] sm:right-[21%] w-[clamp(52px,7vw,96px)]',
	},
	{
		id: 'hero-filter',
		kind: 'filter',
		delay: -0.8,
		className: 'reveal reveal-pop top-[74%] right-[6%] z-[3] sm:top-[62%] sm:right-[8%] w-[clamp(58px,8vw,112px)]',
	},
	{ id: 'hero-pen', kind: 'pen', delay: -3, className: 'reveal reveal-pop top-[73%] left-[7%] z-[3] sm:top-[64%] sm:left-[15%] w-[clamp(52px,7vw,96px)]' },
]

type Props = {
	/** While true, the sheet lies see-through over the opening screen, so its names show on the unfolding paper. */
	unfolding: boolean
	/** Turns true once the paper covers the screen, to bring in everything but the names. */
	entered: boolean
	/** Points at the names. */
	titleRef: Ref<HTMLHeadingElement>
}

/**
 * The first sheet: navigation and the invitation itself. It starts as the letter
 * from the envelope, with only the names on it. It stops a little short of the
 * bottom of the screen, so the top of the next sheet shows that the page goes on.
 */
export function Hero({ unfolding, entered, titleRef }: Props) {
	const { couple, hero, menu, wedding } = site
	return (
		<Sheet
			as="header"
			id="top"
			tone="paper"
			seed={1}
			flat
			className={`hero flex min-h-[calc(100svh-72px)] flex-col items-center px-6 pt-7 pb-[clamp(28px,5svh,72px)] ${unfolding ? 'z-[101] bg-transparent!' : ''} ${entered ? 'in' : ''}`}
		>
			<SiteNav mark={couple.monogram.replace('&', ' & ')} hashtag={couple.hashtag} items={menu} />
			<PlaythingSet items={PLAYTHINGS} />
			<div className="reveal pointer-events-none absolute inset-0">
				<Sprig className="bottom-10 left-[max(-30px,4vw-60px)] w-[clamp(110px,17vw,250px)]" />
			</div>
			<div className="reveal pointer-events-none absolute inset-0">
				<Sprig flip delay={-2} className="top-[110px] right-[max(-30px,4vw-60px)] w-[clamp(100px,15vw,220px)]" />
			</div>
			<Invitation couple={couple} hero={hero} titleRef={titleRef} />
			<TearOffCalendar
				starts={wedding.starts}
				text={hero.calendar}
				entered={entered}
				className="reveal reveal-pop absolute right-[4%] bottom-4 z-[3] text-[6.4px] sm:bottom-7 sm:text-[8px] lg:right-[18%] xl:top-[62%] xl:right-auto xl:bottom-auto xl:left-[calc(50%+266px)] xl:text-[10px]"
			/>
			<ScrollHint text={hero.scrollHint} target="letter" />
		</Sheet>
	)
}
