import { motion } from 'motion/react'
import { inView as inViewOptions, lineRise } from '@/lib/motion'

type Props = {
  lines: string[]
  as?: 'h1' | 'h2' | 'p'
  /** Show the last line in tx-3 */
  mutedLast?: boolean
  /** Start when scrolled into view instead of on mount */
  inView?: boolean
  className?: string
  id?: string
}

/**
 * Headline whose lines each sit on their own row in an overflow-hidden mask and rise into place.
 * The text is in the DOM from the first render, so screen readers get it immediately; only
 * its position animates. Lines that wrap on narrow screens are balanced.
 */
export function SplitHeadline({ lines, as: Tag = 'h1', mutedLast = false, inView = false, className = '', id }: Props) {
  const MotionTag = motion[Tag]
  const trigger = inView ? { whileInView: 'show', viewport: inViewOptions } : { animate: 'show' }

  return (
    <MotionTag id={id} initial="hidden" {...trigger} className={className}>
      {lines.map((line, i) => (
        <span key={line} className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
          {/* The space keeps words apart in the accessible name ("mind? Let’s"), collapsed visually */}
          {i > 0 && ' '}
          <motion.span
            custom={i}
            variants={lineRise}
            className={`block text-balance ${mutedLast && i === lines.length - 1 ? 'text-tx-3' : ''}`}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}
