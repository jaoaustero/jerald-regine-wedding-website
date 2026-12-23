/** The name under which the guest's browser keeps the choice. */
const KEY = 'music'

/**
 * Tells whether the guest muted the music, on this visit or an earlier one.
 */
export function wasMuted(): boolean {
	try {
		return localStorage.getItem(KEY) === 'muted'
	} catch {
		// Some browsers are set to keep nothing for any site.
		return false
	}
}

/**
 * Remembers for the next visit whether the guest muted the music.
 */
export function rememberMuted(muted: boolean) {
	try {
		if (muted) localStorage.setItem(KEY, 'muted')
		else localStorage.removeItem(KEY)
	} catch {
		// Where nothing is kept, the music is simply back on the next visit.
	}
}
