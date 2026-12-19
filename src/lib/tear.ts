/**
 * Draws a torn paper edge as an SVG path inside a 1200 x 20 box.
 * @param seed Any whole number; the same seed always gives the same edge.
 */
export function tearPath(seed: number): string {
  let s = seed >>> 0
  const rand = () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const steps = [7, 9, 12, 15, 19, 24]
  const points: string[] = []
  for (let x = 0; x < 1200; x += steps[Math.floor(rand() * steps.length)]) {
    points.push(`L${x} ${(2 + rand() * 11).toFixed(1)}`)
  }
  return `M0 21 ${points.join(' ')} L1200 6 L1200 21 Z`
}
