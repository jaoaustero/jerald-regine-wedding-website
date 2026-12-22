import { PointingHand } from '../atoms/illustrations/PointingHand'

/** What the label says to guests with a mouse, and to guests on a touch screen. */
export type NudgeText = { mouse: string; touch: string }

type Props = {
	/** Where the fingertip points inside the area, as CSS lengths. */
	at: { left: string; top: string }
	text: NudgeText
}

/**
 * A hand that glides to an item and taps it, with a paper label saying what to do.
 * Driven by useNudge.
 */
export function HandNudge({ at, text }: Props) {
	return (
		<div aria-hidden="true" className="nudge pointer-events-none absolute z-[9] max-sm:scale-80" style={at}>
			<div key={`${at.left} ${at.top}`}>
				<span className="nudge-ring absolute -top-6 -left-6 size-12 rounded-full border-2 border-rose" />
				<PointingHand className="nudge-hand absolute top-0 -left-[18px] w-12" />
			</div>
			<span className="absolute top-[62px] left-0 -translate-x-1/2 -rotate-3 bg-butter px-3 py-0.5 font-hand text-[22px] whitespace-nowrap text-ink shadow-[0_8px_16px_-10px_rgba(47,58,51,.6)]">
				<span className="pointer-coarse:hidden">{text.mouse}</span>
				<span className="hidden pointer-coarse:inline">{text.touch}</span>
			</span>
		</div>
	)
}
