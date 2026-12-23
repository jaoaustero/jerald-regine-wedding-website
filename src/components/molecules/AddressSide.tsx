import { COUNT_FROM, type Address } from '../../hooks/useAddress'
import { useFontReady } from '../../hooks/useFontReady'
import { postmarkDate } from '../../lib/calendar'
import { DatedPostmark } from '../atoms/illustrations/DatedPostmark'
import { PostageStamp } from '../atoms/illustrations/PostageStamp'
import { TurnCountdown } from '../atoms/TurnCountdown'
import { NameLine, type NameLineText } from './NameLine'

/** The form the name belongs to. Its button is under the envelope. */
export const ADDRESS_FORM = 'envelope-address'

/** The handwriting font; nothing is written on the envelope until it has loaded. */
const HAND = '500 28px "Caveat Variable"'

export type AddressSideText = NameLineText & { from: string; postmark: string }

type Props = {
	address: Address
	text: AddressSideText
	/** The letters on the stamp. */
	monogram: string
}

/**
 * The front of the envelope: who it is from, a line for the guest's name, and room for a stamp,
 * which goes on and gets its postmark once the name is found on the guest list. It then counts down
 * to the moment it turns over.
 */
export function AddressSide({ address, text, monogram }: Props) {
	const { step, lookup } = address
	const penReady = useFontReady(HAND)
	const turned = step === 'turned'
	const stamped = step === 'stamped' || (turned && !!lookup.guest)
	return (
		<form
			id={ADDRESS_FORM}
			onSubmit={address.find}
			noValidate
			inert={turned}
			className={`side side-address rounded-md bg-[#FBF6EE] shadow-[0_30px_44px_-22px_rgba(47,58,51,.4)] ${penReady ? '' : '*:invisible'}`}
		>
			<p className="absolute top-[5.8%] left-[5%] m-0 w-[6em] font-hand text-[max(15px,calc(var(--env-w)*.041))] leading-[1.15] text-balance text-sage">
				{text.from}
			</p>
			{stamped ? (
				<PostageStamp monogram={monogram} className="stamp-place" />
			) : (
				<div aria-hidden="true" className="stamp-place scale-94 rounded border-[1.5px] border-dashed border-sage/60" />
			)}
			{stamped && <DatedPostmark place={text.postmark} date={postmarkDate()} className="postmark absolute top-[11.5%] right-[14.2%] w-[37.7%]" />}
			<NameLine address={address} text={text} />
			{stamped && <TurnCountdown from={COUNT_FROM} className="countdown absolute right-[7.6%] bottom-[6.5%]" />}
		</form>
	)
}
