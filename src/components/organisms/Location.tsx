import { location, site } from '../../content'
import { SectionHeading } from '../molecules/SectionHeading'
import { Sheet } from '../molecules/Sheet'
import { Stamp } from '../molecules/Stamp'
import { RouteMap } from './RouteMap'

/**
 * How to get from the church to the reception: a little map, then both addresses.
 */
export function Location() {
	const { church, reception } = location
	const stamp = { monogram: site.couple.monogram, linkText: location.mapLink }
	return (
		<Sheet id="location" titled tone="sage" seed={13} className="flex flex-col items-center gap-[60px] px-6 pt-[150px] pb-60">
			<SectionHeading id="location" kicker={location.kicker} title={location.title}>
				<p className="m-0 text-sage">{location.hint}</p>
			</SectionHeading>
			<RouteMap
				church={church}
				reception={reception}
				travelTime={location.travelTime}
				travelNote={location.travelNote}
				sign={location.jeepneySign}
				mapNote={location.mapNote}
				nudgeText={location.nudge}
			/>
			<div className="grid w-full max-w-[860px] grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-10">
				<Stamp place={church} letter="A" rotate={-1.5} {...stamp} />
				<Stamp place={reception} letter="B" rotate={1.2} {...stamp} />
			</div>
		</Sheet>
	)
}
