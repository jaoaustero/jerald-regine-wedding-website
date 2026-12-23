/**
 * A handwritten hint, with an arrow nudging to the side, that there is more to swipe to.
 */
export function SwipeHint({ text, className = '' }: { text: string; className?: string }) {
	return (
		<p className={`m-0 flex items-center justify-center gap-2.5 font-hand text-[23px] leading-tight text-sage ${className}`}>
			{text}
			<svg
				aria-hidden="true"
				viewBox="0 0 34 14"
				className="swipe-arrow h-3.5 w-[34px] overflow-visible"
				fill="none"
				stroke="#4F6753"
				strokeWidth="1.6"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<path d="M1 8 C 10 5, 20 9, 31 6 M25 1 L32 6 L26 12" />
			</svg>
		</p>
	)
}
