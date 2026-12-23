import { Monogram } from '../Monogram'

/** The outline of a stamp 88 wide and 112 high, with a row of small round bites along each side. */
const EDGE = [
	'M0 0',
	'h2 a2 2 0 0 0 4 0 h2'.concat(' ').repeat(11),
	'v2 a2 2 0 0 0 0 4 v2'.concat(' ').repeat(14),
	'h-2 a2 2 0 0 0 -4 0 h-2'.concat(' ').repeat(11),
	'v-2 a2 2 0 0 0 0 -4 v-2'.concat(' ').repeat(14),
	'Z',
].join(' ')

type Props = {
	/** Size and position classes. */
	className?: string
}

/**
 * A postage stamp with flowers and the couple's logo on it.
 */
export function PostageStamp({ className = '' }: Props) {
	return (
		<svg aria-hidden="true" viewBox="0 0 88 112" className={`block overflow-visible drop-shadow-[0_3px_3px_rgba(47,58,51,.28)] ${className}`}>
			<path d={EDGE} fill="#FFFEFB" />
			<rect x="10" y="10" width="68" height="92" fill="#F8E3E8" stroke="#2F3A33" />
			<use href="#sprig" x="25" y="13" width="38" height="54" />
			<Monogram x="31.5" y="67.5" width="25" height="30.1" fill="#8C354C" />
		</svg>
	)
}
