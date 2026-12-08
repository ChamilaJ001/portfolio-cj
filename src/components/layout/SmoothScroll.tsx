import { useEffect, useRef, type ReactNode } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { LenisContext, scrollToHash } from '@/lib/smoothScroll'

/**
 * Sets up Lenis once (skipped for prefers-reduced-motion) and turns every
 * same-page "#..." link into a smooth scroll that clears the sticky nav.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenis = useRef<Lenis | null>(null)

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lenis.current = new Lenis({ autoRaf: true })
    }

    // Deep links such as #projects?f=ai have no matching id for the browser to jump to
    if (window.location.hash.length > 1) {
      scrollToHash(window.location.hash, lenis.current, { immediate: true, focus: false })
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest('a')
      const href = a?.getAttribute('href')
      if (!a || !href?.startsWith('#') || a.target === '_blank') return
      if (!scrollToHash(href, lenis.current)) return
      e.preventDefault()
      if (href === '#top') history.pushState(null, '', location.pathname + location.search)
      else if (location.hash !== href) history.pushState(null, '', href)
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      lenis.current?.destroy()
      lenis.current = null
    }
  }, [])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}
