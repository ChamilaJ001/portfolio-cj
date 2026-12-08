import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  /** Accessible name for the strip, e.g. "Tools I use" */
  label?: string
}

/**
 * Renders its children twice in a row and slides the pair left by 50% in a loop.
 * Each copy carries its own trailing gap so the loop is seamless. Pauses on hover.
 */
export function Marquee({ children, className = '', label }: Props) {
  const copy = 'flex shrink-0 items-center gap-12 pr-12'
  return (
    <div className={`group overflow-hidden ${className}`} role={label ? 'region' : undefined} aria-label={label}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <div className={copy}>{children}</div>
        <div className={copy} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
