/**
 * A heart drawn with a pen, which draws itself when it is wanted.
 * @param drawn Whether it has been drawn yet.
 */
export function PenHeart({ drawn, className = '' }: { drawn: boolean; className?: string }) {
	return (
		<svg aria-hidden="true" viewBox="0 0 60 60" className={`ink overflow-visible ${drawn ? 'on' : ''} ${className}`}>
			<path
				d="M30 52 C 8 36, 6 14, 22 12 C 30 11, 32 20, 30 24 C 32 14, 44 8, 50 18 C 56 30, 40 44, 30 52"
				fill="none"
				stroke="#B4536B"
				strokeWidth="2.2"
				strokeLinecap="round"
			/>
		</svg>
	)
}
