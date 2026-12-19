import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from 'react'
import { useScrollLock } from '../../hooks/useScrollLock'
import { cycle, TAPE_COLORS, TINTS } from '../../lib/palette'
import { ArrowIcon } from '../atoms/ArrowIcon'
import { Doodle } from '../atoms/Doodle'
import { Polaroid } from '../molecules/Polaroid'

const ARROW = 'absolute top-1/2 z-[2] -mt-[26px] flex size-[52px] items-center justify-center rounded-full border-0 bg-card shadow-[0_8px_18px_-10px_rgba(47,58,51,.6)]'

type Props = {
  photos: { src: string; alt: string; caption: string }[]
  /** Which photo is showing. */
  index: number
  onClose: () => void
  /** Called with -1 or 1 to move through the photos. */
  onStep: (by: number) => void
}

/**
 * One photo shown large in a dialog, with tape on top and arrows to move through the set.
 */
export function Lightbox({ photos, index, onClose, onStep }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const photo = photos[index]
  useScrollLock(true)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  /** Lets the arrow keys move through the photos. */
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') onStep(-1)
    if (e.key === 'ArrowRight') onStep(1)
  }
  /** Closes when the dark area around the photo is clicked. */
  const onBackdrop = (e: MouseEvent) => e.target === e.currentTarget && onClose()

  return (
    <dialog ref={ref} aria-label={`Photo ${index + 1} of ${photos.length}`} onCancel={onClose} onKeyDown={onKey} onClick={onBackdrop} className="lightbox">
      <button type="button" aria-label="Previous photo" onClick={() => onStep(-1)} className={`${ARROW} left-[max(8px,50%-300px)]`}>
        <ArrowIcon />
      </button>
      <button type="button" aria-label="Next photo" onClick={() => onStep(1)} className={`${ARROW} right-[max(8px,50%-300px)]`}>
        <ArrowIcon flip />
      </button>
      <Polaroid
        key={index}
        {...photo}
        tint={cycle(TINTS, index)}
        tape={{ width: 140, color: cycle(TAPE_COLORS, index), rotate: -3 }}
        captionClass="text-[26px]"
        className="lightbox-card z-[1] w-[min(420px,84vw,62svh)] -rotate-[1.5deg] px-3 pt-3 pb-2 shadow-[0_30px_60px_-20px_rgba(47,58,51,.6)]"
      >
        <Doodle index={index} drawn />
      </Polaroid>
      <button type="button" onClick={onClose} className="absolute top-4 right-4 z-[2] min-h-11 rounded-full border-0 bg-card px-5 font-hand text-[22px]">
        close
      </button>
    </dialog>
  )
}
