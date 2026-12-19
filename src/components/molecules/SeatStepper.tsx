import { Eyebrow } from '../atoms/Eyebrow'

const ROUND = 'size-11 rounded-full border-[1.3px] border-ink bg-transparent text-[22px] leading-none disabled:opacity-35'

type Props = {
  label: string
  value: number
  max: number
  onChange: (value: number) => void
}

/**
 * Minus and plus buttons around a handwritten number of seats.
 */
export function SeatStepper({ label, value, max, onChange }: Props) {
  return (
    <div role="group" aria-labelledby="seats-label" className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5">
      <Eyebrow as="span" spacing="tight">
        <span id="seats-label">{label}</span>
      </Eyebrow>
      <div className="flex items-center gap-3.5">
        <button type="button" aria-label="One fewer seat" disabled={value <= 1} onClick={() => onChange(value - 1)} className={ROUND}>
          −
        </button>
        <output aria-live="polite" className="min-w-7 text-center font-hand text-[34px] leading-none">
          {value}
        </output>
        <button type="button" aria-label="One more seat" disabled={value >= max} onClick={() => onChange(value + 1)} className={ROUND}>
          +
        </button>
      </div>
    </div>
  )
}
