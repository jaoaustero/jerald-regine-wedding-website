import { useRef, useState, type PointerEvent } from 'react'

type Point = { x: number; y: number }
type Drag = { index: number; startX: number; startY: number; fromX: number; fromY: number; moved: boolean }

const REST: Point = { x: 0, y: 0 }

/**
 * Lets guests drag the photos in the pile around.
 * @returns Each photo's offset, which one is on top or being dragged, and the handlers to wire up.
 */
export function usePileDrag() {
  const [offsets, setOffsets] = useState<Record<number, Point>>({})
  const [top, setTop] = useState(-1)
  const [dragging, setDragging] = useState(-1)
  const drag = useRef<Drag | null>(null)
  const justDragged = useRef(false)

  /** Remembers where a press started and lifts that photo to the top. */
  const start = (index: number, e: PointerEvent<HTMLElement>) => {
    const from = offsets[index] ?? REST
    justDragged.current = false
    drag.current = { index, startX: e.clientX, startY: e.clientY, fromX: from.x, fromY: from.y, moved: false }
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Capture can be refused for synthetic pointers; dragging still works.
    }
    setTop(index)
  }

  /** Moves the pressed photo once the pointer has travelled far enough to count as a drag. */
  const move = (index: number, e: PointerEvent<HTMLElement>) => {
    const d = drag.current
    if (!d || d.index !== index) return
    const dx = e.clientX - d.startX
    const dy = e.clientY - d.startY
    if (!d.moved && Math.hypot(dx, dy) < 6) return
    d.moved = true
    setDragging(index)
    setOffsets((all) => ({ ...all, [index]: { x: d.fromX + dx, y: d.fromY + dy } }))
  }

  /** Ends the press, noting whether it was a drag so the click that follows can be ignored. */
  const end = () => {
    justDragged.current = Boolean(drag.current?.moved)
    drag.current = null
    setDragging(-1)
  }

  /** Pointer handlers for one photo. */
  const handlers = (index: number) => ({
    onPointerDown: (e: PointerEvent<HTMLElement>) => start(index, e),
    onPointerMove: (e: PointerEvent<HTMLElement>) => move(index, e),
    onPointerUp: end,
    onPointerCancel: end,
  })

  /** Tells whether the click that just happened was the end of a drag, and forgets it. */
  const wasDrag = () => {
    const dragged = justDragged.current
    justDragged.current = false
    return dragged
  }

  /** Sends every photo back to its resting place. */
  const reset = () => {
    setOffsets({})
    setTop(-1)
  }

  return { offsets, top, dragging, handlers, wasDrag, reset }
}

export type PileDrag = ReturnType<typeof usePileDrag>
