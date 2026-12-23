import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { sprout, type BedFlower, type Seed } from '../lib/flowerbed'

type Flowerbed = {
	/** Every flower the guest has planted, oldest first. */
	flowers: BedFlower[]
	/** Plants one more. */
	sow: (seed: Seed) => void
}

const FlowerbedContext = createContext<Flowerbed>({ flowers: [], sow: () => {} })

/**
 * Remembers the flowers a guest plants, so those from the opening screen are in bloom again at
 * the end of the page.
 */
export function FlowerbedProvider({ children }: { children: ReactNode }) {
	const [flowers, setFlowers] = useState<BedFlower[]>([])
	/** Adds a flower to the bed. */
	const sow = useCallback((seed: Seed) => setFlowers((planted) => [...planted, sprout(seed, planted.length)]), [])
	const value = useMemo(() => ({ flowers, sow }), [flowers, sow])
	return <FlowerbedContext.Provider value={value}>{children}</FlowerbedContext.Provider>
}

/**
 * Gives access to the flowers planted so far, and to planting more.
 */
export function useFlowerbed(): Flowerbed {
	return useContext(FlowerbedContext)
}
