import { schedule } from '../../content'
import { cycle, PETALS } from '../../lib/palette'
import { Sprig } from '../atoms/Sprig'
import { ScheduleItem } from '../molecules/ScheduleItem'
import { SectionHeading } from '../molecules/SectionHeading'
import { Sheet } from '../molecules/Sheet'

/**
 * The hand-drawn line the timeline's flowers sit on.
 */
function TimelineThread() {
  return (
    <svg aria-hidden="true" viewBox="0 0 8 300" preserveAspectRatio="none" className="absolute top-[18px] left-[14px] h-[calc(100%-36px)] w-2">
      <path d="M4 2 C 1.5 40, 6.5 80, 4 120 S 1.8 200, 4.6 240 S 3 285, 4 298" fill="none" stroke="#2F3A33" strokeWidth="1.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/**
 * How the day will go: a time and a title for each stop.
 */
export function Schedule() {
  return (
    <Sheet id="schedule" titled tone="paper" seed={14} className="flex flex-col items-center gap-14 px-6 pt-[140px] pb-[220px]">
      <Sprig flip className="top-[150px] right-[max(-24px,7vw-60px)] -z-[1] w-[clamp(90px,14vw,210px)]" />
      <SectionHeading id="schedule" kicker={schedule.kicker} title={schedule.title} />
      <div className="relative w-full max-w-[420px]">
        <TimelineThread />
        <ol className="relative m-0 flex list-none flex-col gap-[34px] p-0">
          {schedule.events.map((event, i) => (
            <ScheduleItem key={i} time={event.time} title={event.title} color={cycle(PETALS, i)} />
          ))}
        </ol>
      </div>
    </Sheet>
  )
}
