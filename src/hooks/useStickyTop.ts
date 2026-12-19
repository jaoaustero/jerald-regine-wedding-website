import { useLayoutEffect, useRef, useState } from 'react'

/**
 * Works out the CSS `top` that lets a tall sticky element scroll until its
 * bottom reaches the bottom of the screen, then hold still.
 * @returns A ref for the element and the `top` value to give it.
 */
export function useStickyTop<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [height, setHeight] = useState<number | null>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setHeight(el.offsetHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const top = height === null ? '-99999px' : `min(0px, calc(100svh - ${height}px))`
  return [ref, top] as const
}
