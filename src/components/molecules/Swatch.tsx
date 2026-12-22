/**
 * A hand-cut circle of colour with its name underneath.
 */
export function Swatch({ name, color }: { name: string; color: string }) {
	return (
		<li className="flex flex-col items-center gap-1.5">
			<span
				aria-hidden="true"
				className="size-[58px] shadow-[inset_0_0_0_1.3px_rgba(47,58,51,.55)]"
				style={{ background: color, borderRadius: '47% 53% 50% 50% / 52% 48% 52% 48%' }}
			/>
			<span className="font-hand text-[22px] leading-tight">{name}</span>
		</li>
	)
}
