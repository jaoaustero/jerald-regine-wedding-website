import type { Address } from '../../hooks/useAddress'
import { WobblyLine } from '../atoms/WobblyLine'

export type NameLineText = { to: string; placeholder: string; both: string; invited: string; spelling: string }

/** The largest letters, and how wide a whole name may be, as shares of the envelope's width. */
const LARGEST = 0.085
const WIDEST = 1.95

/**
 * Picks the words under the name: what is missing from it, or what we found.
 */
function noteUnder({ step, half, lookup }: Address, text: NameLineText): string {
	if (step === 'write') return half ? text.both : ''
	if (step === 'lost') return text.spelling
	return lookup.guest && (step === 'stamped' || step === 'turned') ? text.invited : ''
}

/**
 * Sizes the name so it fits on its line. While it can be changed it is never smaller than
 * 16px, as phones zoom in on fields that are.
 */
function sizeOf(name: string, writing: boolean): string {
	return `max(${writing ? 16 : 11}px, calc(var(--env-w) * ${Math.min(LARGEST, WIDEST / name.length).toFixed(4)}))`
}

type Props = {
	address: Address
	text: NameLineText
}

/**
 * The line on the envelope where the guest writes their name. Once we find them, a note under it
 * says that they are invited.
 */
export function NameLine({ address, text }: Props) {
	const { step, lookup, inputRef, begin } = address
	const writing = step === 'write' || step === 'lost'
	const note = noteUnder(address, text)
	return (
		<div className="name-line absolute inset-x-[8.85%] top-[47.8%]">
			<label htmlFor="envelope-name" className="absolute -top-[.3em] left-0.5 font-hand text-[max(17px,calc(var(--env-w)*.05))] leading-none text-sage">
				{text.to} <span className="sr-only">({text.placeholder})</span>
			</label>
			<input
				ref={inputRef}
				id="envelope-name"
				type="text"
				autoComplete="name"
				autoCapitalize="words"
				enterKeyHint="go"
				spellCheck={false}
				maxLength={60}
				placeholder={text.placeholder}
				readOnly={!writing}
				value={lookup.name}
				onFocus={begin}
				onChange={(e) => lookup.setName(e.target.value)}
				aria-invalid={step === 'lost' || undefined}
				aria-describedby="envelope-note"
				style={{ fontSize: sizeOf(lookup.name, writing) }}
			/>
			<WobblyLine className="w-full" />
			<p
				id="envelope-note"
				role="status"
				className="m-0 pt-[1.5%] text-center font-hand text-[max(19px,calc(var(--env-w)*.058))] leading-tight text-rose-deep"
			>
				{note && (
					<span key={note} className={`block ${lookup.guest ? 'hand-in-late' : 'hand-in'}`}>
						{note}
					</span>
				)}
			</p>
		</div>
	)
}
