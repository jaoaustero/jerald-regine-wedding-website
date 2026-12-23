import { Lining } from './Lining'

/**
 * The envelope's flap: plain paper on the outside, flowery lining on the inside.
 * The lining takes over halfway through the flap swinging open, when it is edge-on.
 */
export function EnvelopeFlap() {
	return (
		<div className="flap absolute inset-x-0 top-0 h-[62%] drop-shadow-[0_2px_3px_rgba(47,58,51,.14)]">
			<svg aria-hidden="true" viewBox="0 0 300 124" preserveAspectRatio="none" className="absolute inset-0 size-full">
				<path d="M0 0 H300 L150 124 Z" fill="#F3EADB" />
			</svg>
			<Lining box="0 0 300 124" d="M17 6 H283 L150 116 Z" className="flap-lining" />
		</div>
	)
}
