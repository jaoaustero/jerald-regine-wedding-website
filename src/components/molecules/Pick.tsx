import { CircleInk } from '../atoms/CircleInk'

type Props = {
  /** Shared by every option in the group. */
  name: string
  value: string
  label: string
  checked: boolean
  onChange: (value: string) => void
  /** Which hand-drawn circle to use. */
  variant?: number
}

/**
 * A radio option that gets circled by hand when chosen.
 */
export function Pick({ name, value, label, checked, onChange, variant = 0 }: Props) {
  return (
    <label className="pick relative inline-flex min-h-12 cursor-pointer items-center px-4 py-1.5 font-serif text-[22px] italic sm:px-[22px] sm:text-2xl">
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} className="sr-only" />
      {label}
      <CircleInk variant={variant} />
    </label>
  )
}
