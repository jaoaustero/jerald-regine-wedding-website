import { useInView } from '../../hooks/useInView'
import { lightAt } from '../../lib/daylight'
import { ChurchOnHill } from '../atoms/illustrations/ChurchOnHill'
import { Fireworks } from '../atoms/illustrations/Fireworks'
import { NightSky } from '../atoms/illustrations/NightSky'
import { PartyLights } from '../atoms/illustrations/PartyLights'
import { WindowSky } from '../atoms/illustrations/WindowSky'

const PANE = 'M10 540 V230 C 10 110, 100 40, 170 8 C 240 40, 330 110, 330 230 V540 Z'

type Props = {
	/** The time of day outside, such as "02:15 PM". */
	time: string
	/** What the picture shows, for screen readers. */
	label: string
	/** Size and position classes. */
	className?: string
}

/**
 * An arched window with a view of the church, from a sunny afternoon until the fireworks at
 * night. The view changes with the time.
 */
export function ChurchWindow({ time, label, className = '' }: Props) {
	const [ref, inView] = useInView<SVGSVGElement>()
	const light = lightAt(time)
	const night = light.sky === 'night'
	return (
		<svg ref={ref} role="img" aria-label={label} viewBox="-15 -4 370 563" className={`stage ${inView ? 'on' : ''} ${className}`}>
			<clipPath id="pane">
				<path d={PANE} />
			</clipPath>
			<g clipPath="url(#pane)">
				<WindowSky {...light} />
				<NightSky out={night} />
				<Fireworks lit={night} />
				<ChurchOnHill shade={light.shade} lamps={light.sky === 'sunset' || night} />
				<PartyLights strung={light.party} sparklers={night} />
			</g>
			<g stroke="#2F3A33" strokeLinejoin="round" fill="none">
				<path d={PANE} strokeWidth="2.4" />
				<path d="M1 542 V228 C 1 104, 94 32, 170 -3 C 246 32, 339 104, 339 228 V542" strokeWidth="1.2" />
				<path d="M-14 542 H354 V558 H-14 Z" fill="#F4EFE4" strokeWidth="2" />
			</g>
		</svg>
	)
}
