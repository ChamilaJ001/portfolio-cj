import { createContext, useContext, type RefObject } from 'react'
import type Lenis from 'lenis'

/** Height of the sticky nav; anchor scrolls stop this far below the top. */
export const NAV_HEIGHT = 72

/** Ref to the Lenis instance; current is null before mount and when smooth scrolling is off (reduced motion). */
export const LenisContext = createContext<RefObject<Lenis | null>>({ current: null })

export const useLenis = () => useContext(LenisContext)

/**
 * Scroll to "#id" (or "#top"), clearing the nav. Ignores anything after "?" so
 * "#projects?f=ai" scrolls to #projects. Returns false if there is no such target.
 */
export function scrollToHash(hash: string, lenis: Lenis | null, { immediate = false, focus = true } = {}) {
  const id = hash.replace(/^#/, '').split('?')[0]
  const el = id && id !== 'top' ? document.getElementById(id) : null
  if (id && id !== 'top' && !el) return false

  const targetTop = () => (el ? el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT : 0)
  const top = targetTop()
  const focusTarget = () => {
    if (!el || !focus) return
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }

  if (lenis) {
    lenis.scrollTo(top, {
      force: true,
      immediate,
      onComplete: () => {
        // Cards render as the page scrolls past them (content-visibility), which can move the
        // target a little; finish with a short correction if it did.
        const corrected = targetTop()
        if (Math.abs(corrected - window.scrollY) > 2) lenis.scrollTo(corrected, { force: true, duration: 0.4, onComplete: focusTarget })
        else focusTarget()
      },
    })
  } else {
    window.scrollTo({ top, behavior: 'auto' })
    focusTarget()
  }
  return true
}
