import { usePlaythings } from '../../context/Playthings'
import { PLAYTHING_ART, type PlaythingKind } from '../atoms/illustrations/playthingArt'

export type PlaythingSpec = {
  /** Unique across the whole page. */
  id: string
  kind: PlaythingKind
  /** Offsets the bobbing so neighbours don't move in step, in seconds. */
  delay?: number
  /** Position and size classes. */
  className: string
}

/**
 * A small drawing that bobs in place, grows and tilts on hover, and falls off the page when clicked.
 */
export function Plaything({ id, kind, delay = 0, className }: PlaythingSpec) {
  const { state, knock } = usePlaythings()
  const fallen = state[id] === 'fall'
  const { label, art } = PLAYTHING_ART[kind]
  return (
    <button
      type="button"
      onClick={() => knock(id)}
      tabIndex={fallen ? -1 : 0}
      aria-hidden={fallen}
      aria-label={`${label}, knock it off the page`}
      className={`obj absolute border-0 bg-transparent p-0 ${state[id] ?? ''} ${className}`}
    >
      <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" stroke="#2F3A33" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" style={{ animationDelay: `${delay}s` }}>
        {art}
      </svg>
    </button>
  )
}
