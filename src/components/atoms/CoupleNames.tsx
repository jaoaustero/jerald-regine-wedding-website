/**
 * Two names joined by a rose italic ampersand. Renders inline; wrap it in the
 * element that sets the size.
 */
export function CoupleNames({ first, second }: { first: string; second: string }) {
  return (
    <>
      <span>{first}</span> <span className="text-rose italic">&amp;</span> <span>{second}</span>
    </>
  )
}
