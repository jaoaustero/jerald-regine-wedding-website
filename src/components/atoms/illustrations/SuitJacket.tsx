import { cycle, POSY } from '../../../lib/palette'

/**
 * The jacket itself, on its hanger, over a shirt and a bow tie.
 */
function Jacket() {
	return (
		<>
			<path d="M120 32 C 120 24, 131 24, 130 15 C 129 6, 114 7, 115 16 M120 32 L78 48 M120 32 L162 48" fill="none" strokeWidth="2.4" />
			<path d="M95 44 C 104 54, 136 54, 145 44 L150 60 L120 156 L90 60Z" fill="#FFFEFB" />
			<path d="M120 70 V146" fill="none" strokeWidth="1.2" strokeOpacity=".5" />
			<path
				d="M92 42 C 80 48, 66 51, 56 57 C 44 64, 40 78, 38 96 L28 178 L54 184 L69 108 L66 208 C 84 216, 104 216, 120 211 C 136 216, 156 216, 174 208 L171 108 L186 184 L212 178 L202 96 C 200 78, 196 64, 184 57 C 174 51, 160 48, 148 42 L164 84 L120 156 L76 84Z"
				fill="#CFE0CC"
			/>
			<path
				d="M92 42 L75 88 L93 91 L86 103 L120 156 C 114 118, 104 76, 92 42Z M148 42 L165 88 L147 91 L154 103 L120 156 C 126 118, 136 76, 148 42Z"
				fill="#BFD8BC"
			/>
			<path
				d="M120 156 C 122 176, 122 194, 120 211 M69 108 L70 92 M171 108 L170 92 M77 180 H101 M139 180 H163 M31 170 L56 176 M209 170 L184 176"
				fill="none"
				strokeWidth="1.6"
			/>
			<path d="M96 43 L120 62 L105 76 L91 52Z M144 43 L120 62 L135 76 L149 52Z" fill="#FFFEFB" strokeWidth="1.7" />
			<path d="M120 65 L101 55 C 97 61, 97 71, 101 77Z M120 65 L139 55 C 143 61, 143 71, 139 77Z M115 60 H125 V71 H115Z" fill="#F2B8C6" />
			<g fill="#4F6753" stroke="none">
				<circle cx="127" cy="168" r="2.7" />
				<circle cx="127" cy="188" r="2.7" />
			</g>
		</>
	)
}

type Props = {
	/** Whose flower is on the lapel, counting from 0; -1 while it is no one's turn. */
	picked: number
	className?: string
}

/**
 * A jacket swinging on its hanger. The flower pinned to its lapel changes to that of the groomsman whose turn it is.
 */
export function SuitJacket({ picked, className = '' }: Props) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 240 226"
			className={`overflow-visible ${className}`}
			stroke="#2F3A33"
			strokeWidth="2"
			strokeLinejoin="round"
			strokeLinecap="round"
		>
			<g className="jacket">
				<Jacket />
				<g key={picked} className={picked < 0 ? undefined : 'lapel-flower'}>
					<path d="M160 98 C 158 110, 154 120, 148 128" fill="none" stroke="#55705A" strokeWidth="2.4" />
					<path
						d="M157 112 c -14 0 -20 -8 -21 -17 c 12 0 19 7 21 17z M156 115 c 12 2 20 -3 24 -12 c -12 -3 -21 2 -24 12z"
						fill="#6B8A70"
						stroke="#55705A"
						strokeWidth="1.4"
					/>
					<use href="#bloom" x="135" y="62" width="52" height="52" style={{ color: cycle(POSY, Math.max(0, picked)) }} />
					<path d="M143 122 L170 112" fill="none" strokeWidth="1.4" />
					<circle cx="172" cy="111" r="2.8" fill="#FFFEFB" strokeWidth="1.4" />
				</g>
			</g>
		</svg>
	)
}
