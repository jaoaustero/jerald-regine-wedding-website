import { site } from '../../content'
import { Sprig } from '../atoms/Sprig'
import { Invitation } from '../molecules/Invitation'
import type { PlaythingSpec } from '../molecules/Plaything'
import { PlaythingSet } from '../molecules/PlaythingSet'
import { ScrollHint } from '../molecules/ScrollHint'
import { Sheet } from '../molecules/Sheet'
import { SiteNav } from './SiteNav'

const PLAYTHINGS: PlaythingSpec[] = [
	{ id: 'hero-dripper', kind: 'dripper', className: 'top-[92px] left-[5%] z-[3] sm:top-[190px] sm:left-[7%] w-[clamp(58px,8vw,112px)]' },
	{ id: 'hero-bloom', kind: 'bloom-pink', delay: -1.4, className: 'top-[88px] left-[30%] z-[3] sm:top-[118px] sm:left-[25%] w-[clamp(46px,5vw,70px)]' },
	{ id: 'hero-lipstick', kind: 'lipstick', delay: -2.2, className: 'top-[86px] right-[30%] z-[3] sm:top-[150px] sm:right-[21%] w-[clamp(52px,7vw,96px)]' },
	{ id: 'hero-filter', kind: 'filter', delay: -0.8, className: 'top-[74%] right-[6%] z-[3] sm:top-[62%] sm:right-[8%] w-[clamp(58px,8vw,112px)]' },
	{ id: 'hero-pen', kind: 'pen', delay: -3, className: 'top-[73%] left-[7%] z-[3] sm:top-[64%] sm:left-[15%] w-[clamp(52px,7vw,96px)]' },
]

/**
 * The first sheet: navigation and the invitation itself.
 * @param entered Turns true when the envelope has opened, to start the entrance animation.
 */
export function Hero({ entered }: { entered: boolean }) {
	const { couple, hero, menu } = site
	return (
		<Sheet
			as="header"
			id="top"
			tone="paper"
			seed={1}
			flat
			className={`hero flex min-h-svh flex-col items-center px-6 pt-7 pb-[72px] ${entered ? 'in' : ''}`}
		>
			<SiteNav mark={couple.monogram.replace('&', ' & ')} hashtag={couple.hashtag} items={menu} />
			<PlaythingSet items={PLAYTHINGS} />
			<Sprig className="bottom-10 left-[max(-30px,4vw-60px)] w-[clamp(110px,17vw,250px)]" />
			<Sprig flip delay={-2} className="top-[110px] right-[max(-30px,4vw-60px)] w-[clamp(100px,15vw,220px)]" />
			<Invitation couple={couple} hero={hero} />
			<ScrollHint text={hero.scrollHint} target="letter" />
		</Sheet>
	)
}
