import { ButterflyDrawing } from './illustrations/ButterflyDrawing'

/**
 * The butterfly from the opening screen, back to rest on something in the hero. It opens
 * and closes its wings slowly, and now and then takes a turn in the air (see index.css).
 * @param className Where it lands, inside a positioned parent.
 */
export function RestingButterfly({ className = '' }: { className?: string }) {
	return (
		<span aria-hidden="true" className={`butterfly-back pointer-events-none absolute ${className}`}>
			<ButterflyDrawing className="butterfly-rest w-full" />
		</span>
	)
}
