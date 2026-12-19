const ROADS = [
  'M0 250 C 200 230, 300 180, 480 200 S 800 60, 1000 90',
  'M270 520 C 310 400, 250 300, 300 0',
  'M560 0 C 600 140, 700 260, 1000 250',
]
const TREES = [
  [70, 110, 16], [104, 128, 12], [330, 96, 16], [540, 84, 13], [575, 100, 16], [650, 440, 16],
  [690, 455, 12], [905, 330, 16], [940, 300, 12], [450, 60, 11], [160, 455, 16], [800, 440, 13],
]
const HOUSES: [number, number, string][] = [
  [410, 150, '#F6DE9C'], [610, 330, '#D9C9EE'], [860, 380, '#F7CDB0'], [300, 220, '#F2B8C6'],
]

/**
 * The roads, each drawn as a wide strip with a dashed centre line.
 */
function Roads() {
  return (
    <>
      <g fill="none" stroke="#E3DCC8" strokeWidth="14" strokeLinecap="round">
        {ROADS.map((d) => <path key={d} d={d} />)}
      </g>
      <g fill="none" stroke="#FFFEFB" strokeWidth="2" strokeDasharray="10 12">
        {ROADS.map((d) => <path key={d} d={d} />)}
      </g>
    </>
  )
}

/**
 * Round trees scattered over the map.
 */
function Trees() {
  return TREES.map(([x, y, r]) => (
    <g key={`${x}-${y}`}>
      <path d={`M${x} ${y + r} V${y + r + 14}`} stroke="#55705A" strokeWidth="2" />
      <circle cx={x} cy={y} r={r} fill="#CFE0CC" stroke="#55705A" strokeWidth="1.5" />
    </g>
  ))
}

/**
 * Little houses with pastel roofs.
 */
function Houses() {
  return HOUSES.map(([x, y, roof]) => (
    <g key={`${x}-${y}`} stroke="#2F3A33" strokeWidth="1.5" strokeLinejoin="round">
      <path d={`M${x} ${y} h34 v24 h-34z`} fill="#FFFEFB" />
      <path d={`M${x - 4} ${y + 1} L${x + 17} ${y - 16} L${x + 38} ${y + 1}Z`} fill={roof} />
    </g>
  ))
}

/**
 * The map's background on a 1000 x 520 canvas: land, river, roads, trees and houses.
 */
export function MapScenery() {
  return (
    <>
      <rect width="1000" height="520" fill="#F6F3E8" />
      <path d="M1000 350 C 900 360, 820 420, 760 440 S 640 500, 600 520 L 700 520 C 760 490, 860 460, 1000 430 Z" fill="#D9E8F0" stroke="#9DBCCB" strokeWidth="1.5" />
      <Roads />
      <Trees />
      <Houses />
    </>
  )
}
