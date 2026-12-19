import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

type State = Record<string, 'fall' | 'back'>

type Playthings = {
  /** Which objects have fallen or are dropping back in, by id. */
  state: State
  /** Knocks one object off the page. */
  knock: (id: string) => void
  /** Drops every fallen object back into place. */
  restore: () => void
  /** Puts everything back at once, with no animation. */
  reset: () => void
}

const PlaythingsContext = createContext<Playthings>({ state: {}, knock: () => {}, restore: () => {}, reset: () => {} })

/**
 * Remembers which little objects have been knocked off the page, for the whole site.
 */
export function PlaythingsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>({})
  const knock = useCallback((id: string) => setState((s) => (s[id] === 'fall' ? s : { ...s, [id]: 'fall' })), [])
  const restore = useCallback(
    () => setState((s) => Object.fromEntries(Object.keys(s).map((id) => [id, 'back' as const]))),
    [],
  )
  const reset = useCallback(() => setState({}), [])
  const value = useMemo(() => ({ state, knock, restore, reset }), [state, knock, restore, reset])
  return <PlaythingsContext.Provider value={value}>{children}</PlaythingsContext.Provider>
}

/**
 * Gives access to the fallen-object state and its actions.
 */
export function usePlaythings(): Playthings {
  return useContext(PlaythingsContext)
}
