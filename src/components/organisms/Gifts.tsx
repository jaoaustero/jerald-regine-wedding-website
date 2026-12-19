import { gifts } from '../../content'
import { GiftEnvelope } from '../atoms/illustrations/GiftEnvelope'
import { Sprig } from '../atoms/Sprig'
import { SectionHeading } from '../molecules/SectionHeading'
import { Sheet } from '../molecules/Sheet'

/**
 * A short note about gifts.
 */
export function Gifts() {
  return (
    <Sheet id="gifts" titled tone="lilac" seed={17} className="flex flex-col items-center gap-9 px-6 pt-[150px] pb-[230px]">
      <Sprig className="top-[130px] left-[max(-24px,8vw-60px)] -z-[1] w-[clamp(90px,13vw,200px)]" />
      <Sprig flip delay={-2.5} className="top-[190px] right-[max(-24px,8vw-60px)] -z-[1] w-[clamp(80px,11vw,170px)]" />
      <SectionHeading id="gifts" kicker={gifts.kicker} title={gifts.title} />
      <GiftEnvelope className="rise w-[110px]" />
      <p className="rise m-0 max-w-[620px] text-center font-serif text-[clamp(20px,2.3vw,26px)] leading-[1.55]">{gifts.message}</p>
      {gifts.details && <p className="rise m-0 text-center font-hand text-[26px] leading-snug whitespace-pre-line">{gifts.details}</p>}
    </Sheet>
  )
}
