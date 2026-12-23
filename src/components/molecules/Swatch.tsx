/** A circle drawn by hand around 0,0, its end overlapping its start. */
const RING =
	'M11.9 -3.5 C 10.4 -10.4, 2.5 -13.6, -4.7 -11.7 C -11.9 -9.7, -14.6 -1.7, -11.9 5 C -9.2 11.7, -1 14.1, 6 11.2 C 12.4 8.4, 14.4 1.2, 11.4 -5.2 C 10.2 -7.7, 8.2 -9.7, 5.7 -10.9'

type Props = {
	name: string
	color: string
	/** Whether this is the colour the photos have now. */
	picked: boolean
	onPick: () => void
}

/**
 * A hand-cut circle of colour with its name underneath. Pressing it gives the outfit photos that
 * colour, and draws a ring around it.
 */
export function Swatch({ name, color, picked, onPick }: Props) {
	return (
		<li>
			<button
				type="button"
				aria-pressed={picked}
				onClick={onPick}
				className="flex cursor-pointer flex-col items-center gap-1.5 border-0 bg-transparent px-0.5 py-0 transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
			>
				<span aria-hidden="true" className="relative block size-[clamp(42px,12.8vw,50px)] sm:size-[58px]">
					<span
						className="absolute inset-0 shadow-[inset_0_0_0_1.3px_rgba(47,58,51,.55)]"
						style={{ background: color, borderRadius: '47% 53% 50% 50% / 52% 48% 52% 48%' }}
					/>
					<svg viewBox="-14 -14 28 28" className={`ink absolute -inset-[15%] overflow-visible ${picked ? 'on' : ''}`}>
						<path d={RING} pathLength="560" fill="none" stroke="#B4536B" strokeWidth=".8" strokeLinecap="round" />
					</svg>
				</span>
				<span className="font-hand text-[21px] leading-tight sm:text-[22px]">{name}</span>
			</button>
		</li>
	)
}
