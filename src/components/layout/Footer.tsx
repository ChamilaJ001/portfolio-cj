import { footer } from '@/content/site'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="pt-10 pb-11">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <Logo />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2">
            {footer.links.map((link) => {
              const external = link.href.startsWith('http')
              return (
                <a
                  key={link.label}
                  href={link.href}
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="link-underline text-tx-2 transition-[color] hover:text-tx"
                >
                  {link.label}
                </a>
              )
            })}
          </nav>
        </div>
        <div className="mt-7 flex flex-wrap justify-between gap-4">
          <p className="text-label">{footer.copyright}</p>
          <p className="text-label">{footer.credit}</p>
        </div>
      </div>
    </footer>
  )
}
