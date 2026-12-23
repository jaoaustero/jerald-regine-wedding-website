import { useCallback, useEffect, useRef, useState } from 'react'
import { rememberMuted, wasMuted } from '../lib/muted'

/** How long the music takes to reach its full volume, in ms. */
const SWELL = 2000

/** What a guest does that lets a page make sound. Browsers differ in which of these they accept. */
const SIGNS = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'] as const

/**
 * Lets the music swell up instead of coming in at full volume. iPhones leave the volume to the
 * buttons on their side and ignore this.
 */
function swell(audio: HTMLAudioElement, volume: number) {
	const begun = performance.now()
	/** Sets the volume for this moment, and goes on until it is reached or the music stops. */
	const step = (now: number) => {
		const share = Math.min(1, Math.max(0, now - begun) / SWELL)
		audio.volume = volume * share * share
		if (share < 1 && !audio.paused) window.requestAnimationFrame(step)
	}
	step(begun)
}

/**
 * Plays music behind the whole site, from the opening screen on. Browsers keep a page silent until
 * the guest presses, taps or types something, so where the music can't start at once it starts with
 * that. It rests while the page is out of sight, and stays off for guests who muted it before.
 * @param volume How loud the music is, from 0 to 1.
 * @returns Whether it plays, `toggle()` to mute it or bring it back, a ref for the button that does
 * so, and what the audio element needs.
 */
export function useMusic(volume: number) {
	const audioRef = useRef<HTMLAudioElement>(null)
	const buttonRef = useRef<HTMLButtonElement>(null)
	const muted = useRef(true)
	const [playing, setPlaying] = useState(false)

	/** Plays the music if it should be heard now, and rests it if not. A browser that refuses is asked again at the next sign. */
	const settle = useCallback(() => {
		const audio = audioRef.current
		if (muted.current || document.hidden) audio?.pause()
		else if (audio?.paused) audio.play().catch(() => undefined)
	}, [])

	useEffect(() => {
		const off = new AbortController()
		/** Takes any sign from the guest but a press on the button, which decides for itself. */
		const onSign = ({ target }: Event) => {
			if (!buttonRef.current?.contains(target as Node)) settle()
		}
		muted.current = wasMuted()
		settle()
		for (const sign of SIGNS) document.addEventListener(sign, onSign, { signal: off.signal, capture: true, passive: true })
		document.addEventListener('visibilitychange', settle, { signal: off.signal })
		return () => off.abort()
	}, [settle])

	/** Mutes the music or brings it back, also for the next visit. */
	const toggle = () => {
		muted.current = playing
		rememberMuted(playing)
		settle()
	}
	/** Follows the music when it starts. */
	const onPlay = () => {
		muted.current = false
		setPlaying(true)
		if (audioRef.current) swell(audioRef.current, volume)
	}
	/** Follows the music when it stops. A pause key or unplugged headphones mute it for this visit. */
	const onPause = () => {
		if (!document.hidden) muted.current = true
		setPlaying(false)
	}

	return { playing, toggle, buttonRef, audio: { ref: audioRef, onPlay, onPause } }
}
