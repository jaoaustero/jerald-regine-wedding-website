import { useFireworks } from '../../hooks/useFireworks'
import { useInView } from '../../hooks/useInView'
import { skyBackground, type Sky } from '../../lib/daylight'
import { Moon } from '../atoms/illustrations/Moon'
import { Skyrocket } from '../atoms/illustrations/Skyrocket'
import { Stars } from '../atoms/illustrations/Stars'

/** Where the fireworks around the ticket burst, and how big: above and below the words on phones, at their sides on wider screens. */
const PLACES = [
	'top-[11%] left-[16%] w-[160px] sm:top-[27%] sm:left-[14%] sm:w-[clamp(200px,25vw,400px)]',
	'top-[14%] left-[87%] w-[170px] sm:top-[30%] sm:left-[86%] sm:w-[clamp(200px,25vw,400px)]',
	'top-[91%] left-[11%] w-[150px] sm:top-[74%] sm:left-[10%] sm:w-[clamp(160px,18vw,290px)]',
	'top-[89%] left-[89%] w-[160px] sm:top-[72%] sm:left-[90%] sm:w-[clamp(160px,19vw,300px)]',
	'top-[4%] left-[41%] w-[110px] sm:top-[13%] sm:left-[34%] sm:w-[clamp(120px,14vw,220px)]',
]

/**
 * The sky over the RSVP after a guest says yes: a sunset the dragonfly leaves in, then a night with
 * the moon, stars and the fireworks from the schedule, which go on for as long as the guest is
 * there. It fills the screen wherever the page is scrolled to, so nothing seems to jump when the
 * ticket takes the place of the reply card.
 * @param sky The sky as it is now. By day the paper shows.
 */
export function EveningSky({ sky }: { sky: Sky }) {
	const [ref, inView] = useInView<HTMLDivElement>(0.02)
	const { fireworks, light } = useFireworks(PLACES)
	const night = sky === 'night'
	return (
		<div ref={ref} aria-hidden="true" className="evening pointer-events-none absolute inset-0 overflow-clip">
			<div className="sticky top-0 h-lvh">
				<div className="dusk absolute inset-0" style={{ background: skyBackground('sunset'), opacity: sky === 'day' ? 0 : 1 }} />
				<div
					className={`fireworks dusk absolute inset-0 ${night && inView ? 'lit' : ''}`}
					style={{ background: skyBackground('night'), opacity: night ? 1 : 0 }}
				>
					{/* None in the middle, where one could pass for a dot in the words. */}
					<div className="absolute inset-0 mask-[radial-gradient(60%_45%_at_50%_45%,transparent_55%,black)] sm:mask-[radial-gradient(42%_45%_at_50%_45%,transparent_50%,black)]">
						<Stars />
					</div>
					<svg viewBox="-30 -32 60 64" className="absolute top-[3%] left-[60%] w-[clamp(36px,5vw,72px)] sm:top-[7%] sm:left-[89%]">
						<Moon />
					</svg>
					{fireworks.map(({ id, place, ...firework }) => (
						<Skyrocket key={id} {...firework} className={`-translate-1/2 ${place}`} onLaunch={() => light(id)} />
					))}
				</div>
			</div>
		</div>
	)
}
