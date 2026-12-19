import { Eyebrow } from '../atoms/Eyebrow'
import { Pick } from './Pick'

type Props = {
  legend: string
  name: string
  options: { value: string; label: string }[]
  value: string
  onChange: (value: string) => void
}

/**
 * A question with a few options to circle.
 */
export function PickGroup({ legend, name, options, value, onChange }: Props) {
  return (
    <fieldset className="m-0 border-0 p-0">
      <Eyebrow as="legend" spacing="tight" className="mb-2 p-0">
        {legend}
      </Eyebrow>
      <div className="flex flex-wrap gap-x-1 gap-y-2.5 sm:gap-x-[30px]">
        {options.map((option, i) => (
          <Pick key={option.value} name={name} {...option} checked={value === option.value} onChange={onChange} variant={i} />
        ))}
      </div>
    </fieldset>
  )
}
