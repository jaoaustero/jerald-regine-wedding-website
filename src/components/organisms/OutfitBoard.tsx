import { cycle, TAPE_COLORS, TINTS } from '../../lib/palette'
import { Polaroid } from '../molecules/Polaroid'

const ROTATIONS = [-2, 1.5, -1, 2, -1.5, 1]
const TAPE_ROTATIONS = [3, -4, 2, -3, 4, -2]

/**
 * A grid of taped outfit photos, each slightly tilted.
 * @param looks The outfit ideas to show.
 */
export function OutfitBoard({ looks }: { looks: { src: string; alt: string; caption: string }[] }) {
  return (
    <ul className="m-0 grid w-full max-w-[820px] list-none grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-9 gap-y-12 p-0">
      {looks.map((look, i) => (
        <li key={i} className="rise">
          <Polaroid
            {...look}
            ratio="aspect-[3/4]"
            tint={cycle(TINTS, i)}
            tape={{ width: 96, color: cycle(TAPE_COLORS, i + 1), rotate: cycle(TAPE_ROTATIONS, i) }}
            className="px-2.5 pt-2.5 pb-1.5 shadow-[0_10px_24px_-14px_rgba(47,58,51,.45)]"
            style={{ rotate: `${cycle(ROTATIONS, i)}deg` }}
          />
        </li>
      ))}
    </ul>
  )
}
