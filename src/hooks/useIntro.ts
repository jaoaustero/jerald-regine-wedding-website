import { useCallback, useEffect, useState } from 'react'
import { useScrollLock } from './useScrollLock'

export type Stage = 'loading' | 'seal' | 'open' | 'out' | 'unfold' | 'done'

/**
 * When each step of the envelope opening starts, in ms after loading reaches 100%.
 * "unfold" lasts as long as the paper takes to open and the names to land on it
 * (the folds in index.css, FLIGHT in usePaperReveal).
 */
const OPENING: [number, Stage][] = [
	[400, 'seal'],
	[950, 'open'],
	[2650, 'out'],
	[3500, 'unfold'],
	[5300, 'done'],
]
const HERO_ENTERS_AT = 5150
const GIVE_UP_AFTER = 10000

/**
 * Starts loading the fonts and pictures.
 * @param urls Pictures to wait for.
 * @returns `progress()` gives the share loaded so far (0 to 1); `cancel()` stops the safety timer.
 */
function trackLoading(urls: string[]) {
	const total = urls.length + 1
	let loaded = 0
	const bump = () => {
		loaded += 1
	}
	for (const url of urls) {
		const img = new Image()
		img.onload = bump
		img.onerror = bump
		img.src = url
	}
	void (document.fonts ? document.fonts.ready : Promise.resolve()).then(bump)
	// Never keep guests waiting on a slow picture.
	const giveUp = window.setTimeout(() => {
		loaded = total
	}, GIVE_UP_AFTER)
	return { progress: () => Math.min(1, loaded / total), cancel: () => window.clearTimeout(giveUp) }
}

/**
 * Runs the opening screen: a percentage that follows real loading, then the
 * envelope opening in stages.
 * @param urls Pictures that must load before the envelope opens.
 */
export function useIntro(urls: string[]) {
	const [stage, setStage] = useState<Stage>('loading')
	const [pct, setPct] = useState(0)
	const [heroIn, setHeroIn] = useState(false)
	const [run, setRun] = useState(0)

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setStage('done')
			setPct(100)
			setHeroIn(true)
			return
		}
		setStage('loading')
		setPct(0)
		setHeroIn(false)

		const loading = trackLoading(urls)
		const timers: number[] = []
		let shown = 0
		const ticker = window.setInterval(() => {
			shown = Math.min(Math.round(loading.progress() * 100), shown + 2 + Math.round(Math.random() * 4))
			setPct(shown)
			if (shown < 100) return
			window.clearInterval(ticker)
			for (const [ms, next] of OPENING) timers.push(window.setTimeout(() => setStage(next), ms))
			timers.push(window.setTimeout(() => setHeroIn(true), HERO_ENTERS_AT))
		}, 70)

		return () => {
			loading.cancel()
			window.clearInterval(ticker)
			timers.forEach((t) => window.clearTimeout(t))
		}
	}, [run, urls])

	useScrollLock(stage !== 'done')

	const replay = useCallback(() => {
		window.scrollTo(0, 0)
		setRun((n) => n + 1)
	}, [])

	return { stage, pct, heroIn, replay }
}
