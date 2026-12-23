import { Bloom } from '../atoms/Bloom'
import type { NudgeText } from './HandNudge'

/**
 * A quiet line at the foot of the opening screen, telling guests they can plant
 * flowers while they wait. It only shows up when the wait is long enough to read it.
 */
export function PlantHint({ text }: { text: NudgeText }) {
	return (
		<p
			aria-hidden="true"
			className="plant-hint pointer-events-none absolute inset-x-0 bottom-5 m-0 flex items-center justify-center gap-2 font-hand text-xl text-sage"
		>
			<Bloom className="size-4" />
			<span className="pointer-coarse:hidden">{text.mouse}</span>
			<span className="hidden pointer-coarse:inline">{text.touch}</span>
		</p>
	)
}
