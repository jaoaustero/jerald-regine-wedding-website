import { site } from '../../content'
import { usePlaythings } from '../../context/Playthings'
import { Button } from '../atoms/Button'
import { CoupleNames } from '../atoms/CoupleNames'
import { Hashtag } from '../atoms/Hashtag'
import { WobblyLine } from '../atoms/WobblyLine'
import { Flowerbed } from '../molecules/Flowerbed'
import { Sheet } from '../molecules/Sheet'

/**
 * The last sheet: the couple's names, date, hashtag, a way to replay the opening, and the
 * flowers the guest has planted.
 * @param onReplay Starts the envelope opening again.
 */
export function Footer({ onReplay }: { onReplay: () => void }) {
	const { couple, footer } = site
	const { reset } = usePlaythings()

	/** Puts every fallen object back, then replays the opening. */
	const replay = () => {
		reset()
		onReplay()
	}

	return (
		<Sheet as="footer" tone="green" seed={19} className="flex flex-col items-center gap-3.5 pt-[72px] text-center">
			<WobblyLine className="w-[min(220px,60%)]" />
			<p className="m-0 px-6 font-serif text-[34px] leading-tight">
				<CoupleNames first={couple.first} second={couple.second} />
			</p>
			<p className="m-0 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-6">
				<span className="text-[13px] tracking-[.2em] text-sage uppercase">{footer.date}</span>
				<Hashtag tag={couple.hashtag} className="text-[28px]" />
			</p>
			<Button variant="hand" onClick={replay}>
				{footer.replay}
			</Button>
			<div className="mt-5 self-stretch">
				<Flowerbed text={footer.garden} />
			</div>
		</Sheet>
	)
}
