import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { nav } from '@/content/site'
import { useActiveSection } from '@/lib/useActiveSection'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'

const sectionIds = nav.links.map((l) => l.id).filter((id) => id !== 'top')

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const active = useActiveSection(sectionIds, 'top')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    menuButton.current?.focus()
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40">
        {/* Backdrop fades in (opacity only) once the page scrolls past 24px */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-bg/80 backdrop-blur-md transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0'}`}
        />
        <div className="wrap relative flex h-[72px] items-center gap-4 lg:gap-6">
          <Logo />
          <span className="grow" />
          <nav aria-label="Main" className="hidden gap-1 rounded-full border border-line bg-s1 p-1 md:flex">
            {nav.links.map((link) => {
              const on = active === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={on ? 'location' : undefined}
                  className={`relative inline-flex h-[34px] items-center rounded-full px-3 text-sm lg:px-4 font-medium transition-[color] duration-250 ${on ? 'text-tx' : 'text-tx-2 hover:text-tx'}`}
                >
                  {on && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-s3"
                      transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              )
            })}
          </nav>
          <span className="grow" />
          <Button href={nav.cta.href} size="sm" arrow className="max-md:hidden">
            {nav.cta.label}
          </Button>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={nav.menuLabel}
            className="grid size-[38px] cursor-pointer place-items-center rounded-full border border-line-2 bg-s1 text-tx md:hidden"
          >
            <Menu size={18} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} active={active} />
    </>
  )
}
