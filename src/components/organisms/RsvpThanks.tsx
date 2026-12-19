import { Bloom } from '../atoms/Bloom'
import { Button } from '../atoms/Button'

type Props = {
  title: string
  body: string
  /** Reopens the form. */
  onEdit: () => void
}

/**
 * What guests see after replying.
 */
export function RsvpThanks({ title, body, onEdit }: Props) {
  return (
    <div role="status" className="flex flex-col items-center gap-3.5 pt-5 pb-2.5 text-center">
      <Bloom className="sway size-[72px]" />
      <p className="m-0 font-hand text-[40px] leading-[1.1] text-rose">{title}</p>
      <p className="m-0 max-w-[400px]">{body}</p>
      <Button variant="text" onClick={onEdit}>
        Change my reply
      </Button>
    </div>
  )
}
