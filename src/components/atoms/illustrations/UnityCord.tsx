const LOOPS = 'M90 82 C 70 48, 18 40, 18 82 C 18 124, 70 116, 90 82 C 110 48, 162 40, 162 82 C 162 124, 110 116, 90 82'
const ENDS = 'M84 92 C 80 108, 76 118, 78 132 M96 92 C 100 108, 104 118, 102 132'

/**
 * A cord that winds into a figure eight and is tied with a flower, for the sponsors who bind the couple together.
 */
export function UnityCord({ className = '' }: { className?: string }) {
	return (
		<svg aria-hidden="true" viewBox="0 0 180 160" className={`overflow-visible ${className}`} fill="none" stroke="#2F3A33" strokeLinecap="round">
			<path className="cord" pathLength="1" d={LOOPS} strokeWidth="12" />
			<path className="cord" pathLength="1" d={LOOPS} stroke="#F6DE9C" strokeWidth="8.4" />
			<g className="candle-lit cord-knot">
				<path d={ENDS} strokeWidth="5" />
				<path d={ENDS} stroke="#F6DE9C" strokeWidth="2.6" />
				<path d="M74 130 h9 l2 18 h-13z M97 130 h9 l2 18 h-13z" fill="#F6DE9C" strokeWidth="1.6" strokeLinejoin="round" />
				<use href="#bloom" x="68" y="60" width="44" height="44" style={{ color: '#F2B8C6' }} />
			</g>
		</svg>
	)
}
