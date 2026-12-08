import { useEffect, useState } from 'react'

/**
 * Which of `ids` is in view: the last one crossing a band just below the
 * middle of the viewport. Returns `fallback` above the first section.
 */
export function useActiveSection(ids: string[], fallback: string) {
  const [active, setActive] = useState(fallback)
  const key = ids.join(',')

  useEffect(() => {
    const els = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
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
  }, [key, fallback])

  return active
}
