import { useCallback, useState, type PointerEvent } from 'react'
import { useFlowerbed } from '../context/Flowerbed'
import { pickLook, type FlowerLook } from '../lib/flowerbed'

/** A flower a guest has planted: where on the screen (in px), and how it looks. */
export type Planted = FlowerLook & { id: string; x: number; y: number; turn: number }

/** The garden keeps only its newest flowers, so the screen stays light. */
const MOST = 40

/** Where a press does something else already, so no flower is planted. */
const TAKEN = 'button, input, label'

/** At the end of the page the flowers open from left to right. This is how long that takes, in seconds. */
const WAVE = 1.2

/**
 * Lets guests plant flowers by pressing anywhere on an element that fills the screen. Each one
 * is planted in the flowerbed at the end of the page as well.
 * @returns The flowers planted so far, and `plant` to use as the element's onPointerDown.
 */
export function useGarden() {
	const [flowers, setFlowers] = useState<Planted[]>([])
	const { sow } = useFlowerbed()
	/** Plants a flower where the guest pressed, here and at the end of the page. */
	const plant = useCallback(
		({ button, pointerId, timeStamp, clientX, clientY, target }: PointerEvent) => {
			if (button !== 0 || (target as Element).closest(TAKEN)) return
			const look = pickLook()
			const across = clientX / window.innerWidth
			setFlowers((planted) => [
				...planted.slice(1 - MOST),
				{ id: `${timeStamp} ${pointerId}`, x: clientX, y: clientY, turn: Math.random() * 72, ...look },
			])
			sow({ ...look, across, wait: across * WAVE })
		},
		[sow],
	)
	return { flowers, plant }
}
