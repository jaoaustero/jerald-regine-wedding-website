import { Plaything, type PlaythingSpec } from './Plaything'

/**
 * A group of little objects scattered over their parent.
 * @param items Where each object sits and what it is.
 */
export function PlaythingSet({ items }: { items: PlaythingSpec[] }) {
  return items.map((item) => <Plaything key={item.id} {...item} />)
}
