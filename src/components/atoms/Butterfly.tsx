import { ButterflyDrawing } from './illustrations/ButterflyDrawing'

/**
 * A butterfly for the opening screen. It waits out of sight, flutters in to wander
 * about its spot, and leaves when the envelope does (see index.css).
 * @param here Whether it has been called in yet.
 */
export function Butterfly({ here }: { here: boolean }) {
	return (
		<div aria-hidden="true" className={`butterfly pointer-events-none absolute -top-[46%] left-[14%] z-[6] ${here ? 'here' : ''}`}>
			<div className="butterfly-x">
				<ButterflyDrawing className="butterfly-y w-9 max-sm:w-7" />
			</div>
		</div>
	)
}
