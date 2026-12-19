/**
 * Turns a path from a config file into a URL the site can load.
 * @param src A path such as "/photos/01.jpg", or a full web address.
 */
export function asset(src: string): string {
  if (!src || /^(https?:)?\/\//.test(src) || src.startsWith('data:')) return src
  return import.meta.env.BASE_URL + src.replace(/^\//, '')
}
