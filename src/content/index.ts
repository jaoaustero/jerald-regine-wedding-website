import site from './site.json'
import photos from './photos.json'
import location from './location.json'
import schedule from './schedule.json'
import entourage from './entourage.json'
import attire from './attire.json'
import gifts from './gifts.json'
import rsvp from './rsvp.json'
import guests from './guests.json'
import { asset } from '../lib/asset'

export { site, photos, location, schedule, entourage, attire, gifts, rsvp, guests }

/** Every picture named in the config files. The opening screen waits for these. */
export const preloadList: string[] = [...photos.photos.map((p) => p.src), ...attire.inspo.map((p) => p.src), location.church.photo, location.reception.photo]
	.filter(Boolean)
	.map(asset)
