// Numbering shared by the `references` layout and <Cite>.
// Entries are numbered across the whole deck: a second `references` slide
// continues where the one before it stopped.

export type Reference = string | {
  id?: string
  title: string
  authors?: string
  source?: string
  year?: string | number
  url?: string
}

interface SlideLike { no: number, meta?: { slide?: { frontmatter?: Record<string, any> } } }

export interface RefHit { num: number, slide: number }

function referenceSlides(slides: readonly SlideLike[]) {
  return slides
    .map(route => ({ no: route.no, fm: route.meta?.slide?.frontmatter }))
    .filter(s => s.fm?.layout === 'references' && Array.isArray(s.fm.references))
    .map(s => ({ no: s.no, refs: s.fm!.references as Reference[] }))
}

/** Number of reference entries on `references` slides before slide `no`. */
export function referenceOffset(slides: readonly SlideLike[], no: number) {
  return referenceSlides(slides)
    .filter(s => s.no < no)
    .reduce((n, s) => n + s.refs.length, 0)
}

/** Every entry with an `id`, mapped to its deck-wide number and its slide. */
export function referenceIndex(slides: readonly SlideLike[]) {
  const map = new Map<string, RefHit>()
  let n = 0
  for (const s of referenceSlides(slides)) {
    for (const ref of s.refs) {
      n++
      if (ref && typeof ref === 'object' && ref.id != null && !map.has(String(ref.id)))
        map.set(String(ref.id), { num: n, slide: s.no })
    }
  }
  return map
}
