/**
 * The front of the envelope: the pocket the letter sits in, with a crease running
 * up from each bottom corner.
 */
export function EnvelopePocket() {
	return (
		<>
			<div className="envp absolute inset-0 z-[3] rounded-md bg-[#FBF6EE]" style={{ clipPath: 'polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%)' }} />
			<svg aria-hidden="true" viewBox="0 0 300 200" preserveAspectRatio="none" className="envp absolute inset-0 z-[3] size-full">
				<path
					d="M2 198 C 50 150, 96 122, 138 100 M298 198 C 250 152, 204 120, 162 100"
					fill="none"
					stroke="#D9CBB4"
					strokeWidth="1.2"
					strokeLinecap="round"
					vectorEffect="non-scaling-stroke"
				/>
			</svg>
		</>
	)
}
