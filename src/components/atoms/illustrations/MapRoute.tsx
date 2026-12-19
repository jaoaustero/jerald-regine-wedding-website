const ROUTE = 'M255 340 C 300 440, 420 470, 510 360 S 610 170, 715 190'
const HAND = "'Caveat Variable', cursive"

type Props = {
  /** Travel time shown in the pill, such as "30–40 mins". */
  time: string
  /** Small note under the pill. */
  note: string
}

/**
 * The marching dashed route from A to B with a car driving along it.
 */
function RouteLine() {
  return (
    <>
      <path d={ROUTE} fill="none" stroke="#FFFEFB" strokeWidth="12" strokeLinecap="round" />
      <path className="route" d={ROUTE} fill="none" stroke="#B4536B" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="255" cy="340" r="9" fill="#FFFEFB" stroke="#B4536B" strokeWidth="4" />
      <circle cx="715" cy="190" r="9" fill="#B4536B" stroke="#FFFEFB" strokeWidth="3" />
      <g className="car">
        <path d="M-20 -9 h30 c8 0 12 5 12 9 s-4 9 -12 9 h-30 c-5 0 -7 -4 -7 -9 s2 -9 7 -9z" fill="#F6DE9C" stroke="#2F3A33" strokeWidth="2" />
        <path d="M-8 -9 v18 M6 -9 v18" stroke="#2F3A33" strokeWidth="1.5" />
      </g>
    </>
  )
}

/**
 * The route between the two venues and its travel time, drawn over the map scenery.
 */
export function MapRoute({ time, note }: Props) {
  return (
    <>
      <RouteLine />
      <g transform="rotate(-3 410 318)">
        <rect x="318" y="290" width="184" height="56" rx="28" fill="#FFFEFB" stroke="#2F3A33" strokeWidth="2" />
        <text x="410" y="328" textAnchor="middle" fontFamily={HAND} fontWeight="600" fontSize="34" fill="#2F3A33">
          {time}
        </text>
        <text x="410" y="380" textAnchor="middle" fontFamily={HAND} fontWeight="500" fontSize="24" fill="#4F6753">
          {note}
        </text>
      </g>
    </>
  )
}
