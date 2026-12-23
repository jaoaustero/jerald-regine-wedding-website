import { LoopArrow } from '../atoms/LoopArrow'
import { PeekingLetter } from '../atoms/illustrations/PeekingLetter'
import { SectionLink } from '../atoms/SectionLink'

/**
 * The nudge to keep reading: a handwritten line, a letter peeking out of its
 * envelope and an arrow pointing down. Clicking it scrolls to the section.
 */
export function ScrollHint({ text, target }: { text: string; target: string }) {
	return (
		<SectionLink target={target} className="scroll-hint reveal relative z-[4] flex flex-col items-center text-sage no-underline">
			<span className="hint-text font-hand text-[22px]">{text}</span>
			<PeekingLetter className="hint-envelope mt-1 w-[58px]" />
			<LoopArrow className="mt-1.5 h-9" />
		</SectionLink>
	)
}
