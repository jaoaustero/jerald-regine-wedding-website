import { schedule } from '../../content'
import { useScrollSteps } from '../../hooks/useScrollSteps'
import { cycle, PETALS } from '../../lib/palette'
import { Sprig } from '../atoms/Sprig'
import { Vine } from '../atoms/Vine'
import { ChurchWindow } from '../molecules/ChurchWindow'
import { ScheduleItem } from '../molecules/ScheduleItem'
import { SectionHeading } from '../molecules/SectionHeading'
import { Sheet } from '../molecules/Sheet'

const { kicker, title, windowLabel, events } = schedule

/**
 * Tells whether the day has got to a stop yet.
 * @param index The stop.
 * @param now The stop the day is at.
 */
function stageOf(index: number, now: number) {
	if (index === now) return 'now'
	return index < now ? 'past' : 'next'
}

/**
 * How the day will go: a time and a title for each stop. As the page scrolls down the list, the
 * day outside the window goes by; pressing a stop jumps to it.
 */
export function Schedule() {
	const [listRef, now, jumpTo] = useScrollSteps<HTMLOListElement>(events.length)
	return (
		<Sheet id="schedule" titled tone="paper" seed={14} className="flex flex-col items-center gap-14 px-6 pt-[140px] pb-[220px]">
			<Sprig flip className="top-[150px] right-[max(-24px,7vw-60px)] -z-[1] w-[clamp(90px,14vw,210px)]" />
			<SectionHeading id="schedule" kicker={kicker} title={title} />
			<div className="flex w-full max-w-[460px] items-start justify-center gap-3 md:max-w-none md:gap-[72px]">
				<div className="relative min-w-0 flex-1 md:flex-none">
					<Vine grown={now / (events.length - 1)} />
					<ol ref={listRef} className="relative m-0 flex list-none flex-col gap-[34px] p-0">
						{events.map((event, i) => (
							<ScheduleItem key={i} {...event} color={cycle(PETALS, i)} stage={stageOf(i, now)} onPick={() => jumpTo(i)} />
						))}
					</ol>
				</div>
				<ChurchWindow
					time={events[now].time}
					label={`${windowLabel} ${events[now].time}`}
					className="rise sticky top-[calc(50svh-120px)] w-[34vw] max-w-[170px] flex-none md:top-[max(16px,calc(50svh-290px))] md:order-first md:w-[clamp(260px,34vw,370px)] md:max-w-none"
				/>
			</div>
		</Sheet>
	)
}
