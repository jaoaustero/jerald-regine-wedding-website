type Props = {
	color: string
	/** The lighter colour of its wing. */
	wing: string
	/** The colour of the flower on its head, if it wears one. */
	flower?: string
	/** Leans forward in the second half of the loop instead of the first. */
	late?: boolean
}

/**
 * A plump little bird looking to the right, which leans forward now and then. Its feet are at the
 * origin of the drawing it is in.
 */
export function Songbird({ color, wing, flower, late = false }: Props) {
	return (
		<g className="songbird" style={{ animationDelay: late ? '-2.4s' : '0s' }}>
			<path d="M-3 -2 V5 M5 -2 V5" strokeWidth="1.8" />
			<path
				d="M16 -27 C 13 -38, -2 -38, -5 -28 C -8 -21, -16 -16, -25 -13 L-38 -10 L-35 -4 L-23 -5 C -12 4, 9 3, 15 -10 C 18 -16, 18 -21, 16 -27Z"
				fill={color}
			/>
			<path d="M-3 -19 C 5 -15, 4 -6, -6 -5 C -14 -4, -20 -7, -26 -12 C -17 -13, -12 -22, -3 -19Z" fill={wing} strokeWidth="1.6" />
			<path d="M16.4 -28 L25 -23.6 L17 -20.6Z" fill="#F6DE9C" strokeWidth="1.5" />
			<circle cx="8.4" cy="-27" r="1.7" fill="#2F3A33" stroke="none" />
			<circle cx="11" cy="-20.6" r="2.5" fill="#B4536B" fillOpacity=".35" stroke="none" />
			{flower && <use href="#bloom" x="-6" y="-45" width="15" height="15" style={{ color: flower }} />}
		</g>
	)
}
