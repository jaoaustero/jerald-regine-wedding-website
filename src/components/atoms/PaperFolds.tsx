import type { Ref } from 'react'

/**
 * The rest of the letter's sheet, folded away behind it. Mounting it unfolds the
 * paper: one flap swings open above the letter and one below, then one at each
 * side, until the sheet covers its parent.
 * @param foldsRef Points at the folds, so usePaperReveal can say where the letter is.
 */
export function PaperFolds({ foldsRef }: { foldsRef: Ref<HTMLDivElement> }) {
	return (
		<div ref={foldsRef} aria-hidden="true" className="folds pointer-events-none absolute inset-0">
			<div className="fold fold-left" />
			<div className="fold fold-right" />
			<div className="fold fold-top" />
			<div className="fold fold-bottom" />
			<div className="fold-middle" />
		</div>
	)
}
