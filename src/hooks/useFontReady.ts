import { useEffect, useState } from 'react'

/**
 * Tells when a web font is ready to draw with, so words set in it can wait
 * instead of showing up in a stand-in font and changing shape a moment later.
 * @param font The font in CSS shorthand, such as `500 28px "Caveat Variable"`.
 */
export function useFontReady(font: string): boolean {
	const [ready, setReady] = useState(() => !document.fonts || document.fonts.check(font))
	useEffect(() => {
		if (ready) return
		let waiting = true
		const show = () => waiting && setReady(true)
		// A font that fails to load must not hide the words for good.
		document.fonts.load(font).then(show, show)
		return () => {
			waiting = false
		}
	}, [font, ready])
	return ready
}
