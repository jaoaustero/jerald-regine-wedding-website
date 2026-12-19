import { NameGroup } from './NameGroup'

type Props = {
  /** 2 or 3 groups side by side. */
  columns: number
  groups: { role: string; names: string[] }[]
}

/**
 * A row of entourage groups that wraps on narrow screens.
 */
export function NameRow({ columns, groups }: Props) {
  const grid =
    columns === 3
      ? 'max-w-[820px] grid-cols-[repeat(auto-fit,minmax(200px,1fr))]'
      : 'max-w-[640px] grid-cols-[repeat(auto-fit,minmax(240px,1fr))]'
  return (
    <dl className={`rise m-0 grid w-full gap-x-7 gap-y-[34px] text-center ${grid}`}>
      {groups.map((group, i) => (
        <NameGroup key={i} role={group.role} names={group.names} />
      ))}
    </dl>
  )
}
