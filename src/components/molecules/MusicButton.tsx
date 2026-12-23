import { useMusic } from '../../hooks/useMusic'
import { asset } from '../../lib/asset'
import { FlyingNotes } from '../atoms/FlyingNotes'
import { MusicIcon } from '../atoms/MusicIcon'

type Props = {
	/** The song, such as "/audio/web/song.m4a". */
	src: string
	/** How loud it plays, from 0 to 1. */
	volume: number
}

/**
 * The music behind the site, and the round paper button in the corner that mutes it. When the
 * music starts, little notes fly off the button to show guests where to stop it.
 */
export function MusicButton({ src, volume }: Props) {
	const { playing, toggle, buttonRef, audio } = useMusic(volume)
	return (
		<>
			<audio {...audio} src={asset(src)} loop preload="metadata" />
			<button
				ref={buttonRef}
				type="button"
				aria-label="Music"
				aria-pressed={playing}
				onClick={toggle}
				className={`music fixed top-[33px] right-6 z-[110] flex size-[46px] touch-manipulation items-center justify-center rounded-full border-0 bg-card p-0 shadow-[0_0_0_1px_rgba(47,58,51,.08),0_8px_18px_-10px_rgba(47,58,51,.6)] ${playing ? 'on' : ''}`}
			>
				<MusicIcon />
				{playing && <FlyingNotes />}
			</button>
		</>
	)
}
