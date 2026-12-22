/**
 * The wedding hashtag, handwritten and swiped with a highlighter. It keeps its
 * capitals as typed, since they spell out the couple's names.
 */
export function Hashtag({ tag, className = '' }: { tag: string; className?: string }) {
	return <span className={`marker inline-block -rotate-2 px-1.5 font-hand leading-tight whitespace-nowrap text-rose-deep ${className}`}>{tag}</span>
}
