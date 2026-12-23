/**
 * The wax of a seal, with letters pressed into it. It fills its parent.
 * @param monogram The letters.
 * @param pressed Whether the letters show yet.
 */
export function Wax({ monogram, pressed = true }: { monogram: string; pressed?: boolean }) {
	return (
		<>
			<div
				className="absolute inset-0 shadow-[0_3px_6px_rgba(80,20,35,.35)]"
				style={{ borderRadius: '48% 52% 55% 45% / 52% 47% 53% 48%', background: 'radial-gradient(circle at 35% 30%, #CF7389, #A8475F 62%, #8C354C)' }}
			/>
			<svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full">
				<circle cx="50" cy="50" r="36" fill="none" stroke="#8C354C" strokeWidth="1.5" opacity=".6" />
				<text
					className={`monogram ${pressed ? 'on' : ''}`}
					x="50"
					y="61"
					textAnchor="middle"
					fontFamily="'Playfair Display Variable', serif"
					fontStyle="italic"
					fontSize="31"
					fill="#FCE6EA"
				>
					{monogram}
				</text>
			</svg>
		</>
	)
}
