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
	/** The letters under the flowers. */
	monogram: string
	/** Size and position classes. */
	className?: string
}

/**
 * A postage stamp with flowers and a monogram on it.
 */
export function PostageStamp({ monogram, className = '' }: Props) {
	return (
		<svg aria-hidden="true" viewBox="0 0 88 112" className={`block overflow-visible drop-shadow-[0_3px_3px_rgba(47,58,51,.28)] ${className}`}>
			<path d={EDGE} fill="#FFFEFB" />
			<rect x="10" y="10" width="68" height="92" fill="#F8E3E8" stroke="#2F3A33" />
			<use href="#sprig" x="20" y="14" width="48" height="68" />
			<text x="44" y="95" textAnchor="middle" fontFamily="'Playfair Display Variable', serif" fontStyle="italic" fontSize="13" fill="#8C354C">
				{monogram}
			</text>
		</svg>
	)
}
