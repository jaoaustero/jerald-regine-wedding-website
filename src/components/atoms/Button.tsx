import type { ButtonHTMLAttributes } from 'react'

export const BUTTON_VARIANTS = {
	/** Dark rounded button for the main action. */
	pill: 'inline-flex min-h-[52px] items-center justify-center rounded-full bg-ink px-11 text-[13px] font-medium tracking-[.2em] text-paper uppercase no-underline hover:bg-rose-deep hover:text-paper disabled:cursor-not-allowed disabled:bg-ink disabled:opacity-40',
	/** Underlined handwriting for playful actions. */
	hand: 'min-h-11 bg-transparent font-hand text-[22px] underline hover:text-rose',
	/** Plain underlined text for quiet actions. */
	text: 'min-h-11 bg-transparent underline hover:text-rose',
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof BUTTON_VARIANTS }

/**
 * A button in one of the site's three styles.
 */
export function Button({ variant = 'pill', type = 'button', className = '', ...rest }: Props) {
	return <button type={type} className={`border-0 ${BUTTON_VARIANTS[variant]} ${className}`} {...rest} />
}
