const LINE = 'M4 2 C 1.5 40, 6.5 80, 4 120 S 1.8 200, 4.6 240 S 3 285, 4 298'

/**
 * The hand-drawn line the timeline's flowers sit on, and the vine that grows down along it.
 * @param grown How far down the vine is, from 0 to 1.
 */
export function Vine({ grown }: { grown: number }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 8 300"
			preserveAspectRatio="none"
			fill="none"
			strokeLinecap="round"
			className="absolute top-[18px] left-[14px] h-[calc(100%-36px)] w-2 overflow-visible"
		>
			<path d={LINE} stroke="#2F3A33" strokeOpacity=".32" strokeWidth="1.4" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />
			<g className="vine" style={{ clipPath: `inset(0 -10px ${100 - grown * 100}% -10px)` }}>
				<path d="M-4 0 H12 V300 H-4 Z" />
				<path d={LINE} stroke="#55705A" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
			</g>
		</svg>
	)
}
