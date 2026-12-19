import { site } from '../../content'
import { usePlaythings } from '../../context/Playthings'
import { Button } from '../atoms/Button'
import { CoupleNames } from '../atoms/CoupleNames'
import { WobblyLine } from '../atoms/WobblyLine'
import { Sheet } from '../molecules/Sheet'

/**
 * The last sheet: the couple's names, date, hashtag and a way to replay the opening.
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
    <Sheet as="footer" tone="green" seed={19} className="flex flex-col items-center gap-3.5 px-6 pt-[72px] pb-14 text-center">
      <WobblyLine className="w-[min(220px,60%)]" />
      <p className="m-0 font-serif text-[34px] leading-tight">
        <CoupleNames first={couple.first} second={couple.second} />
      </p>
      <p className="m-0 text-[13px] tracking-[.2em] text-sage uppercase">
        {footer.date} · {footer.hashtag}
      </p>
      <Button variant="hand" onClick={replay}>
        {footer.replay}
      </Button>
    </Sheet>
  )
}
