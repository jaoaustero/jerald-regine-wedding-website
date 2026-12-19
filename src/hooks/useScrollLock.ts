import { useEffect } from 'react'

/**
 * Stops the page from scrolling while something covers it.
 * @param locked Whether scrolling is currently blocked.
 */
export function useScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [locked])
}
