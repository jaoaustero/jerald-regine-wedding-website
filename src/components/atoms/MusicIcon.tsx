/**
 * Two hand-drawn notes on a beam. They sway while its parent has the "on" class, and are crossed out while it hasn't.
 */
export function MusicIcon() {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 40 40"
			className="music-icon size-[31px]"
			fill="none"
			strokeWidth="2.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<g className="music-notes" stroke="#2F3A33">
				<path d="M14.6 29.6 C 14.3 23.4, 14.9 17.2, 14.6 11.4 C 19.6 10.8, 25 9.3, 29.8 7.4 C 30.2 13.2, 29.6 19.6, 29.9 25.6" />
				<path d="M14.8 17 C 19.8 16.3, 25.2 14.8, 29.9 13" />
				<ellipse cx="10.9" cy="30" rx="4" ry="3.2" transform="rotate(-18 10.9 30)" fill="#F2B8C6" />
				<ellipse cx="26.2" cy="26" rx="4" ry="3.2" transform="rotate(-18 26.2 26)" fill="#F2B8C6" />
			</g>
			<path className="music-strike" pathLength="1" d="M6.6 8 C 14 14.8, 24.6 25.8, 33.6 33" stroke="#B4536B" strokeWidth="2.8" />
		</svg>
	)
}
