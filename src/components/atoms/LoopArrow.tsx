/**
 * A pen arrow that loops once on its way down and draws itself.
 */
export function LoopArrow({ className = '' }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 40 50"
			className={`overflow-visible ${className}`}
			fill="none"
			stroke="#B4536B"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path className="loop-line" pathLength="1" d="M18 2 C 20 12, 32 18, 31 25 C 30 32, 15 30, 16 22 C 17 15, 27 22, 21 46" />
			<path className="loop-tip" pathLength="1" d="M13 38 L21 47 L30 40" />
		</svg>
	)
}
