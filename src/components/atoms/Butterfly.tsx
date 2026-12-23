/** The wings on one side of a body that runs down the line x = 0. */
const UPPER_WING = 'M0 -2 C -4 -12, -15 -13, -15 -5 C -15 0, -7 1, 0 0 Z'
const LOWER_WING = 'M0 0 C -7 1, -12 4, -10 9 C -8 13, -2 9, 0 3 Z'

/**
 * A butterfly seen from above, beating its wings. It waits out of sight, flutters
 * in to wander about its spot, and leaves when the envelope does (see index.css).
 * @param here Whether it has been called in yet.
 */
export function Butterfly({ here }: { here: boolean }) {
	return (
		<div aria-hidden="true" className={`butterfly pointer-events-none absolute -top-[46%] left-[14%] z-[6] ${here ? 'here' : ''}`}>
			<div className="butterfly-x">
				<svg viewBox="-17 -15 34 30" className="butterfly-y block w-9 overflow-visible max-sm:w-7">
					{[1, -1].map((side) => (
						<g key={side} transform={`scale(${side} 1)`}>
							<g className="wing">
								<path d={UPPER_WING} fill="#D9C9EE" />
								<path d={LOWER_WING} fill="#F2B8C6" />
							</g>
						</g>
					))}
					<path
						d="M0 -6 V7 M0 -6 C -1 -10, -4 -12, -6 -12 M0 -6 C 1 -10, 4 -12, 6 -12"
						fill="none"
						stroke="#2F3A33"
						strokeWidth="1.4"
						strokeLinecap="round"
					/>
				</svg>
			</div>
		</div>
	)
}
