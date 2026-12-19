import { rsvp, site } from '../../content'
import { useRsvpForm } from '../../hooks/useRsvpForm'
import { TAPE_COLORS } from '../../lib/palette'
import { Sprig } from '../atoms/Sprig'
import { Tape } from '../atoms/Tape'
import { Sheet } from '../molecules/Sheet'
import { RsvpForm } from './RsvpForm'
import { RsvpThanks } from './RsvpThanks'

/**
 * The words shown after a reply: a plain thank-you, or a nudge to press send
 * when the reply was handed to the guest's email app.
 * @param mailed Whether the reply went to the email app.
 */
function thanksText(mailed: boolean) {
  if (!mailed) return rsvp.thanks
  const { first, second } = site.couple
  return { title: 'almost there', body: `Your reply is ready in your email app. Press send there and it will reach ${first} and ${second}.` }
}

/**
 * The RSVP section: a taped paper card holding the reply form.
 */
export function Rsvp() {
  const form = useRsvpForm()
  const done = form.status === 'sent' || form.status === 'mailed'
  return (
    <Sheet id="rsvp" titled tone="paper" seed={18} className="flex flex-col items-center px-5 py-[120px]">
      <Sprig className="top-[120px] left-[max(-20px,6vw-60px)] w-[clamp(90px,13vw,190px)]" />
      <div className="rise relative flex w-full max-w-[620px] flex-col gap-[30px] bg-card px-[clamp(22px,5vw,56px)] py-[clamp(36px,6vw,60px)] shadow-[0_24px_50px_-30px_rgba(47,58,51,.5)]">
        <Tape width={140} color={TAPE_COLORS[1]} rotate={-2} />
        <header className="flex flex-col items-center gap-1.5 text-center">
          <p className="m-0 font-hand text-[28px] leading-tight text-rose">
            {rsvp.kicker} {rsvp.deadline}
          </p>
          <h2 id="rsvp-title" className="m-0 font-serif text-[clamp(34px,4.4vw,48px)] leading-tight font-normal">
            {rsvp.title}
          </h2>
        </header>
        {done ? <RsvpThanks {...thanksText(form.status === 'mailed')} onEdit={form.edit} /> : <RsvpForm form={form} />}
      </div>
    </Sheet>
  )
}
