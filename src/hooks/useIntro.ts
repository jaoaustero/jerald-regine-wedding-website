import { useCallback, useEffect, useRef, useState } from 'react'
import { useScrollLock } from './useScrollLock'

export type Stage = 'loading' | 'ready' | 'seal' | 'open' | 'out' | 'unfold' | 'done'

/**
 * When each step of the envelope opening starts, in ms after the guest presses the seal.
 * "unfold" lasts as long as the paper takes to open and the names to land on it
 * (the folds in index.css, FLIGHT in usePaperReveal).
 */
const OPENING: [number, Stage][] = [
	[0, 'seal'],
	[550, 'open'],
	[2250, 'out'],
	[3100, 'unfold'],
	[4900, 'done'],
]
const HERO_ENTERS_AT = 4750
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
 * Runs the opening screen: a percentage that follows real loading, a pause at 100%
 * until the guest presses the seal, then the envelope opening in stages.
 * @param urls Pictures that must load before the envelope can open.
 */
export function useIntro(urls: string[]) {
	const [stage, setStage] = useState<Stage>('loading')
	const [pct, setPct] = useState(0)
	const [heroIn, setHeroIn] = useState(false)
	const [run, setRun] = useState(0)
	const timers = useRef<number[]>([])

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
		let shown = 0
		const ticker = window.setInterval(() => {
			shown = Math.min(Math.round(loading.progress() * 100), shown + 2 + Math.round(Math.random() * 4))
			setPct(shown)
			if (shown < 100) return
			window.clearInterval(ticker)
			setStage('ready')
		}, 70)

		return () => {
			loading.cancel()
			window.clearInterval(ticker)
			timers.current.forEach((t) => window.clearTimeout(t))
			timers.current = []
		}
	}, [run, urls])

	useScrollLock(stage !== 'done')

	/** Opens the envelope, once loading has finished and the seal is waiting to be pressed. */
	const open = useCallback(() => {
		// A second press before the first one lands would start the opening twice.
		if (stage !== 'ready' || timers.current.length) return
		for (const [ms, next] of OPENING) timers.current.push(window.setTimeout(() => setStage(next), ms))
		timers.current.push(window.setTimeout(() => setHeroIn(true), HERO_ENTERS_AT))
	}, [stage])

	const replay = useCallback(() => {
		window.scrollTo(0, 0)
		setRun((n) => n + 1)
	}, [])

	return { stage, pct, heroIn, open, replay }
}
