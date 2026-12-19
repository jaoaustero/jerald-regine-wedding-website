/**
 * A small compass rose for the corner of the map.
 */
export function Compass() {
  return (
    <g transform="translate(930 458)" fill="none" stroke="#2F3A33" strokeWidth="1.6" strokeLinejoin="round">
      <circle r="26" fill="#FFFEFB" />
      <path d="M0 -20 L7 0 L0 20 L-7 0Z" fill="#F2B8C6" />
      <text y="-31" textAnchor="middle" fontFamily="'Inter Variable', sans-serif" fontSize="13" fill="#2F3A33" stroke="none">
        N
      </text>
    </g>
  )
}
