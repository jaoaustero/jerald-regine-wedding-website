import { useEffect, useRef } from 'react'

/**
 * Closes a popup when Escape is pressed or the guest clicks outside it.
 * @param open Whether the popup is showing.
 * @param onDismiss Called when it should close.
 * @returns A ref for the element that counts as "inside".
 */
export function useDismiss<T extends HTMLElement>(open: boolean, onDismiss: () => void) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onDismiss()
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onDismiss()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [open, onDismiss])

  return ref
}
