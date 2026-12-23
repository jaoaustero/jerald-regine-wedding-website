import { guests } from '../content'
import { sameName } from './names'

export type Guest = { name: string; seats: number }

/**
 * Finds the invited guest a typed name belongs to.
 * @param fullName The name the guest wrote in the form.
 * @returns The guest from guests.json, or undefined when no one matches.
 */
export function findGuest(fullName: string): Guest | undefined {
	return guests.guests.find((guest) => sameName(guest.name, fullName))
}
