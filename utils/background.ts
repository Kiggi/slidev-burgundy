import type { CSSProperties } from 'vue'

/** Resolve a public-folder path against the deck's base url. */
export function resolveAssetUrl(url: string) {
  if (url.startsWith('/'))
    return import.meta.env.BASE_URL + url.slice(1)
  return url
}

/** Style for an element that shows an image (or a plain colour) as its background. */
export function backgroundStyle(background?: string, size = 'cover'): CSSProperties {
  if (!background)
    return {}
  const isColor = background.startsWith('#') || background.startsWith('rgb')
  if (isColor)
    return { background }
  return {
    backgroundImage: `url("${resolveAssetUrl(background)}")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    backgroundSize: size,
  }
}
