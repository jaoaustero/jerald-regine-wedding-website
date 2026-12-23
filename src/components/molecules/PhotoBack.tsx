import { PenHeart } from '../atoms/PenHeart'
import { WrittenNote } from '../atoms/WrittenNote'
import { Postmark } from '../atoms/illustrations/Postmark'

/** The words that are the same on the back of every photo. */
export type BackText = { monogram: string; signoff: string }

type Props = {
	noteId: string
	/** Which photo this is, such as "2 of 9". */
	place: string
	/** When it was taken. */
	when: string
	note: string
	text: BackText
	/** Whether this side is showing. */
	showing: boolean
}

/**
 * The back of a photo: when it was taken, a postmark, and a note from the couple.
 */
export function PhotoBack({ noteId, place, when, note, text, showing }: Props) {
	return (
		<div aria-hidden={!showing} className="turning-back @container bg-[#FBF8F1] shadow-[0_30px_60px_-20px_rgba(47,58,51,.6)]">
			<div className="absolute inset-[3.4%] border border-ink/30" />
			<Postmark monogram={text.monogram} size="w-[32cqw]" />
			<p className="absolute top-[7.5%] left-[8.6%] m-0 text-left text-[max(2.9cqw,9px)] leading-[1.9] font-medium tracking-[.16em] text-sage uppercase">
				Photo {place}
				<br />
				{when}
			</p>
			<WrittenNote id={noteId} text={note} className="absolute inset-x-[9.5%] top-[27%] bottom-[20%]" />
			<p className="signoff absolute bottom-[8%] left-[9.5%] m-0 font-hand text-[7.6cqw] leading-tight text-rose-deep">{text.signoff}</p>
			<PenHeart drawn={showing} className="absolute right-[11%] bottom-[7.5%] w-[14.5%]" />
		</div>
	)
}
