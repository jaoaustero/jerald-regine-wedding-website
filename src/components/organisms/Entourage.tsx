import { Fragment } from 'react'
import { entourage } from '../../content'
import { CoupleNames } from '../atoms/CoupleNames'
import { Sprig } from '../atoms/Sprig'
import { WobblyLine } from '../atoms/WobblyLine'
import { NameRow } from '../molecules/NameRow'
import { SectionHeading } from '../molecules/SectionHeading'
import { Sheet } from '../molecules/Sheet'

/**
 * Everyone standing with the couple, grouped by role.
 */
export function Entourage() {
  return (
    <Sheet id="entourage" titled tone="cream" seed={15} className="flex flex-col items-center gap-11 px-6 pt-[140px] pb-[220px]">
      <Sprig className="top-[140px] left-[max(-24px,5vw-60px)] -z-[1] w-[clamp(90px,14vw,210px)]" />
      <Sprig flip delay={-2} className="right-[max(-24px,5vw-60px)] bottom-40 -z-[1] w-[clamp(80px,12vw,180px)]" />
      <SectionHeading id="entourage" kicker={entourage.kicker} title={entourage.title} />
      <p className="rise m-0 flex flex-wrap items-baseline justify-center gap-x-[22px] gap-y-1 text-center font-serif text-[clamp(26px,3.2vw,38px)] leading-tight">
        <CoupleNames first={entourage.groom} second={entourage.bride} />
      </p>
      {entourage.rows.map((row, i) => (
        <Fragment key={i}>
          <NameRow columns={row.columns} groups={row.groups} />
          {row.divider && <WobblyLine className="rise w-[min(220px,60%)]" />}
        </Fragment>
      ))}
    </Sheet>
  )
}
