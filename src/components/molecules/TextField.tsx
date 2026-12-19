import { Eyebrow } from '../atoms/Eyebrow'
import { WobblyLine } from '../atoms/WobblyLine'

type Props = {
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  placeholder: string
  type?: 'text' | 'email'
  autoComplete?: string
  /** Renders a textarea instead of a single line. */
  multiline?: boolean
  /** Which hand-drawn underline to use. */
  line?: number
}

/**
 * A handwriting-style form field sitting on a hand-drawn line.
 */
export function TextField({ label, name, value, onChange, placeholder, type = 'text', autoComplete, multiline, line = 0 }: Props) {
  const shared = { name, value, placeholder, required: !multiline }
  return (
    <label className="flex flex-col gap-0.5">
      <Eyebrow as="span" spacing="tight">
        {label}
      </Eyebrow>
      {multiline ? (
        <textarea className="field resize-y" rows={2} {...shared} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className="field" type={type} autoComplete={autoComplete} {...shared} onChange={(e) => onChange(e.target.value)} />
      )}
      <WobblyLine className="field-line w-full" variant={line} weight={1.3} />
    </label>
  )
}
