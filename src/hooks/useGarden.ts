import { useCallback, useState, type PointerEvent } from 'react'
import { PETALS } from '../lib/palette'

/** A flower a guest has planted: where on the screen (in px), and how it looks. */
export type Planted = { id: string; x: number; y: number; size: number; turn: number; color: string }

/** The garden keeps only its newest flowers, so the screen stays light. */
const MOST = 40

/**
 * Lets guests plant flowers by pressing anywhere on an element that fills the screen.
 * @returns The flowers planted so far, and `plant` to use as the element's onPointerDown.
 */
export function useGarden() {
	const [flowers, setFlowers] = useState<Planted[]>([])
	const plant = useCallback(({ button, pointerId, timeStamp, clientX, clientY }: PointerEvent) => {
		if (button !== 0) return
		const look = { size: 30 + Math.random() * 22, turn: Math.random() * 72, color: PETALS[Math.floor(Math.random() * PETALS.length)] }
		setFlowers((planted) => [...planted.slice(1 - MOST), { id: `${timeStamp} ${pointerId}`, x: clientX, y: clientY, ...look }])
	}, [])
	return { flowers, plant }
}
