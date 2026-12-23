/**
 * An open Bible with a ribbon, turning a page.
 */
export function OpenBible({ className = '' }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 120 90"
			className={`overflow-visible ${className}`}
			stroke="#2F3A33"
			strokeWidth="2"
			strokeLinejoin="round"
			strokeLinecap="round"
		>
			<path d="M10 24 H110 V80 H10Z" fill="#BFD8BC" />
			<path d="M60 26 C 46 16, 28 16, 16 20 V74 C 30 70, 48 70, 60 80 C 72 70, 90 70, 104 74 V20 C 92 16, 74 16, 60 26Z" fill="#FFFEFB" />
			<path
				d="M24 32 C 32 30, 42 31, 50 35 M24 42 C 32 40, 42 41, 50 45 M24 52 C 32 50, 42 51, 50 55 M70 35 C 78 31, 88 30, 96 32 M70 45 C 78 41, 88 40, 96 42"
				fill="none"
				strokeWidth="1.2"
				strokeOpacity=".6"
			/>
			<path className="bible-page" d="M60 26 C 72 14, 88 12, 100 16 V70 C 88 66, 72 70, 60 80Z" fill="#FFFEFB" strokeWidth="1.5" />
			<path d="M60 26 V80" fill="none" />
			<path d="M64 77 C 66 80, 64 83, 66 88 l4 -4 l4 3 C 72 82, 74 80, 72 75" fill="#F2B8C6" strokeWidth="1.4" />
		</svg>
	)
}
