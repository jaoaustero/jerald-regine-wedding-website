import { Nestling } from './Nestling'
import { Songbird } from './Songbird'

const BRANCH = 'M3 101 C 34 93, 60 102, 86 100 S 134 91, 157 96'
const TWIGS =
	'M58 88 C 68 95, 82 94, 91 89 M102 87 C 96 95, 84 99, 72 98 M61 95 C 70 101, 84 102, 95 97 M55 84 l-8 -5 M105 84 l8 -6 M57 91 l-7 2 M103 91 l7 1 M70 100 l-6 4'

/** Where each leaf grows from the branch, and how far it is turned. */
const LEAVES = ['translate(30 101) rotate(28)', 'translate(122 98) rotate(62)', 'translate(150 93) rotate(-38)']

/** The colours of the father and the mother: body and wing, and her flower. */
const PARENTS = {
	groom: { father: { color: '#BFD8BC', wing: '#DCEADB' }, mother: { color: '#F2B8C6', wing: '#F8E3E8', flower: '#F6DE9C' } },
	bride: { father: { color: '#D9C9EE', wing: '#F1EEF7' }, mother: { color: '#F7CDB0', wing: '#FBE3D2', flower: '#F2B8C6' } },
}

type Props = {
	/** Whose parents these are. Their little one is dressed as the groom or the bride. */
	of: 'groom' | 'bride'
	className?: string
}

/**
 * Two birds on a branch who lean over to their little one in turn, for the parents.
 */
export function FamilyNest({ of, className = '' }: Props) {
	const { father, mother } = PARENTS[of]
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 160 120"
			className={`overflow-visible ${className}`}
			fill="none"
			stroke="#2F3A33"
			strokeWidth="2"
			strokeLinejoin="round"
			strokeLinecap="round"
		>
			<path d={BRANCH} strokeWidth="7.4" />
			<path d={BRANCH} stroke="#CFE0CC" strokeWidth="3.8" />
			{LEAVES.map((place) => (
				<path
					key={place}
					transform={place}
					d="M0 0 C 3 -7, 11 -9, 17 -5 C 13 2, 5 4, 0 0Z M0 0 C 5 -2, 10 -4, 13 -4"
					fill="#CFE0CC"
					stroke="#55705A"
					strokeWidth="1.4"
				/>
			))}
			<g transform="translate(36 93)">
				<Songbird {...father} />
			</g>
			<g transform="translate(125 90) scale(-1 1)">
				<Songbird {...mother} late />
			</g>
			<path
				className="nest-heart"
				d="M80 46 c -8.6 -6.7 -7.7 -14.4 -3.4 -14.4 c 2.4 0 3.4 2.4 3.4 3.4 c 0 -1 1 -3.4 3.4 -3.4 c 4.3 0 5.2 7.7 -3.4 14.4Z"
				fill="#B4536B"
				strokeWidth="1.4"
			/>
			<Nestling dressed={of} />
			<path d="M54 82 C 55 107, 105 107, 106 82 C 96 89, 64 89, 54 82Z" fill="#F3E3C8" />
			<path d={TWIGS} strokeWidth="1.3" strokeOpacity=".75" />
		</svg>
	)
}
