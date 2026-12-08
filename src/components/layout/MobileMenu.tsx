import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { nav, profile } from '@/content/site'
import { ease } from '@/lib/motion'
import { useLenis } from '@/lib/smoothScroll'
import { Logo } from './Logo'

type Props = { open: boolean; onClose: () => void; active: string }

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** Full-screen menu below 768px: fades in, links slide up, focus is trapped, Esc closes. */
export function MobileMenu({ open, onClose, active }: Props) {
  const dialog = useRef<HTMLDivElement>(null)
  const lenisRef = useLenis()

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const lenis = lenisRef.current

    // Lock page scroll while the menu is up
    if (lenis) lenis.stop()
    else root.style.overflow = 'hidden'

    dialog.current?.querySelector<HTMLElement>('button')?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !dialog.current) return
      const items = [...dialog.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      } else if (!dialog.current.contains(document.activeElement)) {
        e.preventDefault()
        first.focus()
      }
    }

    // Close if the window grows past the mobile breakpoint
    const mq = window.matchMedia('(min-width: 48rem)')
    const onWide = (e: MediaQueryListEvent) => e.matches && onClose()

    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onWide)
    return () => {
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onWide)
      if (lenis) lenis.start()
      else root.style.overflow = ''
    }
  }, [open, onClose, lenisRef])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialog}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={nav.menuLabel}
          className="fixed inset-0 z-50 flex flex-col bg-bg md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.3, ease } }}
          exit={{ opacity: 0, transition: { duration: 0.25, ease } }}
        >
          <div className="wrap flex h-[72px] shrink-0 items-center justify-between">
            <Logo onClick={onClose} />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="grid size-[38px] cursor-pointer place-items-center rounded-full border border-line-2 bg-s1 text-tx"
            >
              <X size={18} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <motion.nav
            aria-label="Main"
            className="wrap flex flex-1 flex-col justify-center gap-2 pb-10"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } } }}
          >
            {nav.links.map((link) => (
              <motion.a
                key={link.id}
                href={link.href}
                onClick={onClose}
                aria-current={active === link.id ? 'location' : undefined}
                variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
                className={`text-h2 w-fit py-1 ${active === link.id ? 'text-tx' : 'text-tx-3'}`}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.nav>

          <motion.div
            className="wrap flex shrink-0 flex-col gap-5 pb-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease, delay: 0.3 } }}
          >
            <Button href={nav.cta.href} onClick={onClose} arrow className="w-fit">
              {nav.cta.label}
            </Button>
            <p className="text-label">
              {profile.location} · {profile.timezone}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
