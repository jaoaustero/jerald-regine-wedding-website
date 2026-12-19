import { Bloom } from '../atoms/Bloom'

type Props = {
  time: string
  title: string
  /** Petal colour of the flower marking this stop. */
  color: string
}

/**
 * One stop on the day's timeline: a flower, a time and a title.
 */
export function ScheduleItem({ time, title, color }: Props) {
  return (
    <li className="rise flex items-center gap-5">
      <Bloom color={color} className="relative size-9 flex-none" />
      <div>
        <p className="m-0 font-hand text-[28px] leading-[1.1] font-semibold text-rose-deep">{time}</p>
        <h3 className="m-0 font-serif text-[clamp(20px,2.2vw,25px)] leading-[1.3] font-normal">{title}</h3>
      </div>
    </li>
  )
}
