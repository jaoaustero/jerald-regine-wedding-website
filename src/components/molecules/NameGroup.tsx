import { Eyebrow } from '../atoms/Eyebrow'

/**
 * A role and the people who hold it, as one entry of a description list.
 */
export function NameGroup({ role, names }: { role: string; names: string[] }) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-1.5">
      <Eyebrow as="dt">{role}</Eyebrow>
      {names.map((name, i) => (
        <dd key={i} className="m-0 font-serif text-[19px] leading-normal">
          {name}
        </dd>
      ))}
    </div>
  )
}
