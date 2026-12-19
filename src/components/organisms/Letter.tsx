import { site } from '../../content'
import type { PlaythingSpec } from '../molecules/Plaything'
import { PlaythingSet } from '../molecules/PlaythingSet'
import { Sheet } from '../molecules/Sheet'

const PLAYTHINGS: PlaythingSpec[] = [
  { id: 'letter-bloom', kind: 'bloom-lilac', delay: -1.9, className: 'top-[150px] right-[13%] z-[3] w-[clamp(46px,5vw,70px)]' },
  { id: 'letter-pencil', kind: 'pencil', delay: -0.4, className: 'top-[170px] left-[9%] z-[3] w-[clamp(52px,7vw,96px)]' },
]

/**
 * A short note from the couple, written like a letter.
 */
export function Letter() {
  const { letter } = site
  return (
    <Sheet id="letter" label="A note from the couple" tone="cream" seed={11} className="flex justify-center px-6 pt-[170px] pb-[230px]">
      <PlaythingSet items={PLAYTHINGS} />
      <article className="rise relative flex max-w-[640px] flex-col items-center gap-[18px] text-center">
        <p className="m-0 font-hand text-[34px] leading-tight text-rose-deep">{letter.greeting}</p>
        <p className="m-0 font-serif text-[clamp(20px,2.3vw,26px)] leading-[1.55]">{letter.body}</p>
        <p className="m-0 font-hand text-[28px] leading-tight">{letter.signoff}</p>
      </article>
    </Sheet>
  )
}
