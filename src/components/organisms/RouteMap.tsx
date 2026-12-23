import { useInView } from '../../hooks/useInView'
import { useNudge } from '../../hooks/useNudge'
import { TAPE_COLORS } from '../../lib/palette'
import { ChurchDrawing } from '../atoms/illustrations/ChurchDrawing'
import { Compass } from '../atoms/illustrations/Compass'
import { HallDrawing } from '../atoms/illustrations/HallDrawing'
import { MapRoute } from '../atoms/illustrations/MapRoute'
import { MapScenery } from '../atoms/illustrations/MapScenery'
import { Tape } from '../atoms/Tape'
import { HandNudge, type NudgeText } from '../molecules/HandNudge'
import { MapSpot, type Place } from '../molecules/MapSpot'

/** Where the pointing hand touches the church and the reception. */
const POINTS = [
	{ left: '18%', top: '38%' },
	{ left: '81%', top: '11%' },
]
const TOUR = [0, 1]

type Props = {
	church: Place
	reception: Place
	travelTime: string
	travelNote: string
	/** The words on the side of the jeepney. */
	sign: string
	/** Small handwritten note in the corner. */
	mapNote: string
	/** Label on the pointing hand, for mouse and touch guests. */
	nudgeText: NudgeText
}

/**
 * A hand-drawn map taped to the page, with the route from the church (A) to the reception (B).
 * While it is on screen the bells ring and the newlyweds drive from one to the other.
 */
export function RouteMap({ church, reception, travelTime, travelNote, sign, mapNote, nudgeText }: Props) {
	const nudge = useNudge(TOUR)
	const [mapRef, inView] = useInView<HTMLElement>()
	return (
		<figure
			ref={mapRef}
			className={`stage rise relative m-0 w-full max-w-[980px] -rotate-[.6deg] bg-card p-[clamp(8px,1.4vw,16px)] shadow-[0_24px_44px_-28px_rgba(47,58,51,.55)] ${inView ? 'on' : ''}`}
		>
			<Tape width={120} color={TAPE_COLORS[1]} rotate={-5} style={{ left: '6%', marginLeft: 0 }} />
			<Tape width={120} color={TAPE_COLORS[2]} rotate={4} style={{ left: 'auto', right: '6%', marginLeft: 0 }} />
			<div ref={nudge.ref} className="nudge-area relative aspect-[1000/520]">
				<svg aria-hidden="true" viewBox="0 0 1000 520" className="absolute inset-0 block size-full">
					<MapScenery />
					<MapRoute time={travelTime} note={travelNote} sign={sign} />
					<Compass />
				</svg>
				<MapSpot
					place={church}
					letter="A"
					drawing={<ChurchDrawing />}
					className="top-[31%] left-[10%] w-[15%]"
					popClass="bottom-[96%] left-1/2 -ml-[105px]"
					nudged={nudge.index === 0}
					onVisit={nudge.stop}
				/>
				<MapSpot
					place={reception}
					letter="B"
					drawing={<HallDrawing />}
					className="top-[6%] left-[72%] w-[17%]"
					popClass="-top-[4%] right-[98%]"
					nudged={nudge.index === 1}
					onVisit={nudge.stop}
				/>
				{nudge.index >= 0 && <HandNudge at={POINTS[nudge.index]} text={nudgeText} />}
			</div>
			<figcaption className="absolute bottom-[clamp(12px,2.4vw,28px)] left-[clamp(16px,3vw,36px)] font-hand text-[clamp(13px,1.8vw,22px)] text-sage">
				{mapNote}
				<span className="sr-only">
					. Map showing the drive from {church.name} to {reception.name}, about {travelTime}.
				</span>
			</figcaption>
		</figure>
	)
}
