import { useEffect, useState } from 'react'

/**
 * Id of the page section in view: the last `main section[id]` crossing a band just below the
 * middle of the viewport. Every section is watched, including ones without a nav link, so the
 * nav highlights nothing (rather than a stale link) while such a section is in view.
 * Returns `fallback` above the first section.
 */
export function useActiveSection(fallback: string) {
  const [active, setActive] = useState(fallback)

  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>('main section[id]')]
    if (els.length === 0) return

    const visible = new Set<string>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id)
          else visible.delete(e.target.id)
        }
        const current = els.filter((el) => visible.has(el.id)).at(-1)
        if (current) setActive(current.id)
        else if (window.scrollY + window.innerHeight * 0.45 < els[0].offsetTop) setActive(fallback)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [fallback])

  return active
}
