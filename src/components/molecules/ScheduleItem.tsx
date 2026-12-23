import { Bloom } from '../atoms/Bloom'

/** How far open the flower is: a bud until its time comes, wide open while it is on. */
const OPEN = {
	past: 'scale-[.86]',
	now: 'scale-[1.12] rotate-[36deg]',
	next: 'scale-[.4] rotate-[-40deg]',
}

type Props = {
	time: string
	title: string
	/** Petal colour of the flower marking this stop. */
	color: string
	/** Whether the day has got to this stop. */
	stage: keyof typeof OPEN
	/** Called when the guest presses it, to see that time of the day. */
	onPick: () => void
}

/**
 * One stop on the day's timeline: a flower, a time and a title. All of it can be pressed.
 */
export function ScheduleItem({ time, title, color, stage, onPick }: Props) {
	return (
		<li className="rise group relative flex items-center gap-3 md:gap-5">
			<Bloom color={color} className={`opening relative size-9 flex-none ${OPEN[stage]}`} />
			<div className="transition-transform duration-300 group-hover:translate-x-1">
				<p className="m-0 font-hand text-[28px] leading-[1.1] font-semibold text-rose-deep">{time}</p>
				<h3 className="m-0 font-serif text-[clamp(20px,2.2vw,25px)] leading-[1.3] font-normal">
					<button
						type="button"
						aria-pressed={stage === 'now'}
						onClick={onPick}
						className="border-0 bg-transparent p-0 text-left after:absolute after:inset-0"
					>
						{title}
					</button>
				</h3>
			</div>
		</li>
	)
}
