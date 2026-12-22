import type { ReactNode } from 'react'
import { MapPopover } from './MapPopover'

export type Place = {
	label: string
	pin: string
	name: string
	address: string
	time: string
	mapUrl: string
	photo: string
}

type Props = {
	place: Place
	/** "A" or "B", shown in the badge. */
	letter: string
	/** The building's drawing. */
	drawing: ReactNode
	/** Position and width on the map. */
	className: string
	/** Where the hover card sits relative to the building. */
	popClass: string
	/** Whether the pointing hand is on this building. */
	nudged: boolean
	/** Called when the building is pressed. */
	onVisit: () => void
}

/**
 * A building on the map. Hovering shows its photo; clicking opens Google Maps.
 */
export function MapSpot({ place, letter, drawing, className, popClass, nudged, onVisit }: Props) {
	return (
		<a
			href={place.mapUrl}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={`${place.label}, ${place.name}: open in Google Maps`}
			onClick={onVisit}
			className={`spot nudge-target absolute block text-center no-underline ${nudged ? 'nudged' : ''} ${className}`}
		>
			<span
				aria-hidden="true"
				className="absolute -top-1.5 -left-1.5 flex size-[clamp(18px,3vw,30px)] items-center justify-center rounded-full bg-rose text-[clamp(10px,1.6vw,15px)] font-medium text-card shadow-[0_0_0_2px_#FFFEFB]"
			>
				{letter}
			</span>
			{drawing}
			<span className="relative left-1/2 block w-max -translate-x-1/2 font-hand text-[clamp(13px,1.9vw,24px)] leading-[1.1] text-ink">{place.pin}</span>
			<MapPopover name={place.name} photo={place.photo} className={popClass} />
		</a>
	)
}
