import { cycle, TAPE_COLORS } from '../../lib/palette'
import { SPARKLE } from './SealSparkles'

/**
 * Sparkles for a trail. They wait unseen at the top left of their parent until
 * something sends them out to twinkle (see sparkleTrail).
 * @param count How many there are to go round.
 */
export function TrailSparkles({ count }: { count: number }) {
	return Array.from({ length: count }, (_, i) => (
		<svg key={i} data-spark viewBox="-12 -12 24 24" className="dragonfly-spark">
			<path d={SPARKLE} fill={cycle(TAPE_COLORS, i)} stroke="#55705A" strokeWidth="1" strokeLinejoin="round" />
		</svg>
	))
}
