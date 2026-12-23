import type { ReactNode } from 'react'
import type { ReplyFlight } from '../../hooks/useReplyFlight'
import { Dragonfly } from '../atoms/Dragonfly'
import { EnvelopeFlap } from '../atoms/EnvelopeFlap'
import { EnvelopePocket } from '../atoms/EnvelopePocket'
import { Lining } from '../atoms/Lining'
import { Wax } from '../atoms/Wax'

type Props = {
	flight: ReplyFlight
	/** The letters on the seal. */
	monogram: string
	/** The reply card. */
	children: ReactNode
}

/**
 * Holds the reply card. Once the reply is sent, the card folds into an envelope like the one the
 * site opened with, which gets a seal and leaves with the dragonfly.
 */
export function ReplyParcel({ flight, monogram, children }: Props) {
	const flying = flight.stage === 'flying'
	return (
		<div
			ref={flight.cardRef}
			tabIndex={-1}
			hidden={flight.stage === 'gone'}
			inert={flying}
			style={flight.sizes}
			className={`w-full max-w-[620px] outline-none ${flying ? 'parcel' : ''}`}
		>
			{flying && (
				<div aria-hidden="true" className="mail">
					<div className="absolute inset-0 overflow-hidden rounded-md bg-[#E6DAC6] shadow-[0_26px_40px_-22px_rgba(47,58,51,.45)]">
						<Lining box="0 0 300 200" d="M0 0 H300 V200 H0 Z" />
					</div>
					<EnvelopeFlap />
				</div>
			)}
			<div className="parcel-card">{children}</div>
			{flying && (
				<>
					<div aria-hidden="true" className="mail z-[3]">
						<EnvelopePocket />
					</div>
					<div aria-hidden="true" data-flying className="mail z-[5]">
						<div className="parcel-seal absolute top-[60%] left-[38%] aspect-square w-[24%] -translate-y-1/2">
							<Wax monogram={monogram} />
						</div>
						<Dragonfly className="carrier absolute bottom-[87%] left-[24%] w-[60%] overflow-visible" />
					</div>
				</>
			)}
		</div>
	)
}
