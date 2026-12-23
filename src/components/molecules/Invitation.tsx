import type { Ref } from 'react'
import { BUTTON_VARIANTS } from '../atoms/Button'
import { CoupleNames } from '../atoms/CoupleNames'
import { Eyebrow } from '../atoms/Eyebrow'
import { Hashtag } from '../atoms/Hashtag'
import { RestingButterfly } from '../atoms/RestingButterfly'
import { SectionLink } from '../atoms/SectionLink'
import { WobblyLine } from '../atoms/WobblyLine'

type Props = {
	couple: { first: string; second: string; hashtag: string }
	hero: { eyebrow: string; tagline: string; date: string; time: string; venue: string; button: string }
	/** Points at the names, which arrive from the letter in the envelope. */
	titleRef: Ref<HTMLHeadingElement>
}

/**
 * The wording of the invitation: who, what, when, where, and the RSVP button.
 */
export function Invitation({ couple, hero, titleRef }: Props) {
	return (
		<div className="relative flex max-w-[900px] grow flex-col items-center justify-center gap-[clamp(16px,2.8svh,26px)] py-[clamp(12px,4svh,48px)] text-center">
			<Eyebrow spacing="wide" className="reveal text-[13px]">
				{hero.eyebrow}
			</Eyebrow>
			<h1 ref={titleRef} className="m-0 flex flex-wrap justify-center gap-x-[.22em] font-serif text-[clamp(54px,9vw,124px)] leading-[1.02] font-normal">
				<CoupleNames first={couple.first} second={couple.second} onAmpersand={<RestingButterfly className="top-[.04em] left-[.38em] w-[.35em]" />} />
			</h1>
			<p className="reveal m-0 font-serif text-[clamp(19px,2.2vw,26px)] italic">{hero.tagline}</p>
			<p className="reveal m-0 -mt-2 sm:hidden">
				<Hashtag tag={couple.hashtag} className="text-[26px]" />
			</p>
			<WobblyLine className="reveal w-[min(300px,70%)]" />
			<p className="reveal m-0 flex flex-col gap-1 text-[15px] tracking-[.16em] uppercase">
				<span>
					{hero.date} · {hero.time}
				</span>
				<span>{hero.venue}</span>
			</p>
			<SectionLink target="rsvp" className={`reveal mt-2.5 min-h-12 px-[34px] ${BUTTON_VARIANTS.pill}`}>
				{hero.button}
			</SectionLink>
		</div>
	)
}
