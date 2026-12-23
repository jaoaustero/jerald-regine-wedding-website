/**
 * Two names joined by a rose italic ampersand. Renders inline; wrap it in the
 * element that sets the size. Each word is marked with data-word so the opening
 * animation can move it.
 */
export function CoupleNames({ first, second }: { first: string; second: string }) {
	return (
		<>
			<span data-word>{first}</span>{' '}
			<span data-word className="text-rose italic">
				&amp;
			</span>{' '}
			<span data-word>{second}</span>
		</>
	)
}
