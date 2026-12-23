/**
 * A wooden clothes peg.
 */
export function Peg({ color, className = '' }: { color: string; className?: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 16 48"
			className={`overflow-visible ${className}`}
			stroke="#2F3A33"
			strokeWidth="1.4"
			strokeLinejoin="round"
			strokeLinecap="round"
		>
			<path
				d="M4 3 C 4 .6, 12 .6, 12 3 L13.4 44 C 13 47, 9.4 47, 8.8 44 L8 25 L7.2 44 C 6.6 47, 3 47, 2.6 44 Z"
				className="transition-[fill] duration-500"
				style={{ fill: color }}
			/>
			<path d="M1.8 17 H14.2 M2.2 20.4 H13.8" fill="none" />
		</svg>
	)
}
