/**
 * A twin-spired church, for the map.
 */
export function ChurchDrawing() {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 120 140"
			className="block w-full"
			fill="#D7EADF"
			stroke="#2F3A33"
			strokeWidth="2"
			strokeLinejoin="round"
			strokeLinecap="round"
		>
			<path d="M18 52 H40 V132 H18Z" />
			<path d="M80 52 H102 V132 H80Z" />
			<path d="M15 52 L29 12 L43 52Z" />
			<path d="M77 52 L91 12 L105 52Z" />
			<path d="M29 12 V2 M25 6 H33 M91 12 V2 M87 6 H95" fill="none" />
			<path d="M40 74 L60 50 L80 74 V132 H40Z" />
			<circle cx="60" cy="86" r="8" fill="#F2B8C6" />
			<path d="M52 132 V114 C52 103, 68 103, 68 114 V132" fill="#FFFEFB" />
			<path
				d="M26 108 V94 C26 88, 32 88, 32 94 V108 M88 108 V94 C88 88, 94 88, 94 94 V108 M26 78 V68 C26 63, 32 63, 32 68 V78 M88 78 V68 C88 63, 94 63, 94 68 V78"
				fill="none"
				strokeWidth="1.5"
			/>
			<path d="M8 132 H112" fill="none" />
		</svg>
	)
}
