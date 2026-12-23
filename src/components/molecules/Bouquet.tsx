import { Stem, type StemSpec } from '../atoms/Stem'

/** Each stem, and the stretch of loading (in percent) over which it grows. */
const STEMS: (StemSpec & { grows: [from: number, to: number] })[] = [
	{ base: [0.26, 0.12], bend: [10, -62], tip: [-36, -118], leaves: [0.38, 0.62], bloom: { color: '#F2B8C6', size: 34 }, grows: [4, 52] },
	{ base: [0.73, 0.12], bend: [-8, -58], tip: [40, -108], leaves: [0.4, 0.66], bloom: { color: '#F6DE9C', size: 32 }, delay: -1.6, grows: [10, 58] },
	{ base: [0.18, 0.14], bend: [-24, -34], tip: [-62, -74], leaves: [0.45, 0.7], bloom: { color: '#D9C9EE', size: 28 }, delay: -3.1, grows: [22, 68] },
	{ base: [0.82, 0.14], bend: [30, -30], tip: [64, -66], leaves: [0.5, 0.75], bloom: { color: '#F7CDB0', size: 26 }, delay: -0.7, grows: [30, 76] },
	{ base: [0.34, 0.1], bend: [6, -40], tip: [-6, -84], leaves: [0.3, 0.5, 0.7, 0.9], delay: -2.4, grows: [40, 84] },
	{ base: [0.64, 0.1], bend: [-10, -36], tip: [4, -72], leaves: [0.5], bloom: { color: '#F2B8C6', size: 20 }, delay: -4, grows: [50, 92] },
]

/**
 * Flowers tucked behind the envelope, which grow as the site loads. They belong
 * to the envelope and drop away with it.
 * @param pct Loading progress from 0 to 100.
 */
export function Bouquet({ pct }: { pct: number }) {
	return (
		<div aria-hidden="true" className="envp pointer-events-none absolute inset-0">
			{STEMS.map(({ grows: [from, to], ...stem }) => (
				<Stem key={stem.base.join()} {...stem} grown={Math.min(1, Math.max(0, (pct - from) / (to - from)))} />
			))}
		</div>
	)
}
