import type { CSSProperties } from 'react'

/** How big the handwriting is, and how far apart its lines are, by the longest note that fits. In percent of the photo's width. */
const SIZES = [
	{ upTo: 115, text: 7.1, line: 11.2 },
	{ upTo: 200, text: 5.8, line: 9 },
	{ upTo: Infinity, text: 4.7, line: 7.2 },
]

/**
 * A handwritten note on ruled lines, written out word by word (see ".written" in index.css).
 * The longer the note, the smaller the handwriting.
 * @param id Lets a button point at the note, so screen readers can read it out.
 * @param text The note.
 * @param className Position classes, inside a parent whose width sets the scale.
 */
export function WrittenNote({ id, text, className = '' }: { id: string; text: string; className?: string }) {
	const size = SIZES.find(({ upTo }) => text.length <= upTo)!
	const words = text.split(/\s+/)
	const style = {
		fontSize: `${size.text}cqw`,
		lineHeight: `${size.line}cqw`,
		'--line': `${size.line}cqw`,
		'--pace': `${Math.min(0.09, 2.4 / words.length)}s`,
	}
	return (
		<p className={`written m-0 overflow-hidden text-left font-hand ${className}`} style={style as CSSProperties}>
			<span id={id} className="sr-only">
				{text}
			</span>
			{words.map((word, i) => (
				<span key={i} aria-hidden="true" style={{ '--turn': i } as CSSProperties}>
					{word}{' '}
				</span>
			))}
		</p>
	)
}
