import { useFontReady } from '../../hooks/useFontReady'

/** The monogram's font; the letters stay out of the wax until it has loaded. */
const MONOGRAM_FONT = 'italic 31px "Playfair Display Variable"'

type Props = {
	/** Letters pressed into the wax. */
	monogram: string
	/** Loading progress from 0 to 100; fills the ring around the seal. */
	pct: number
	/** What the seal stands for, read out by screen readers. */
	label: string
}

/**
 * A wax seal with a monogram and a ring that fills as the site loads.
 */
export function WaxSeal({ monogram, pct, label }: Props) {
	const pressed = useFontReady(MONOGRAM_FONT)
	return (
		<div className="seal absolute top-[60%] left-1/2 z-[5] aspect-square w-[24%]">
			<svg aria-hidden="true" viewBox="0 0 100 100" className="absolute -inset-[16%] size-[132%] -rotate-90">
				<circle cx="50" cy="50" r="46" fill="none" stroke="#B4536B" strokeWidth="2" opacity=".16" />
				<circle
					cx="50"
					cy="50"
					r="46"
					fill="none"
					stroke="#B4536B"
					strokeWidth="2"
					strokeLinecap="round"
					style={{ strokeDasharray: 289, strokeDashoffset: 289 * (1 - pct / 100), transition: 'stroke-dashoffset .2s linear' }}
				/>
			</svg>
			<div
				className="absolute inset-0 shadow-[0_3px_6px_rgba(80,20,35,.35)]"
				style={{ borderRadius: '48% 52% 55% 45% / 52% 47% 53% 48%', background: 'radial-gradient(circle at 35% 30%, #CF7389, #A8475F 62%, #8C354C)' }}
			/>
			<svg role="img" aria-label={label} viewBox="0 0 100 100" className="absolute inset-0 size-full">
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
		</div>
	)
}
