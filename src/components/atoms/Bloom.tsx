/**
 * A small five-petal flower.
 * @param color Petal colour.
 * @param className Size and position classes.
 */
export function Bloom({ color = '#F2B8C6', className = '' }: { color?: string; className?: string }) {
  return (
    <svg aria-hidden="true" className={className} style={{ color }}>
      <use href="#bloom" />
    </svg>
  )
}
