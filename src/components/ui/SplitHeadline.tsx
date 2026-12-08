import { motion } from 'motion/react'
import { inView as inViewOptions, lineRise } from '@/lib/motion'

type Props = {
  lines: string[]
  as?: 'h1' | 'h2' | 'p'
  /** Show the last line in tx-3 */
  mutedLast?: boolean
  /** Start when scrolled into view instead of on mount */
  inView?: boolean
  /** Force each line onto its own row */
  breakLines?: boolean
  className?: string
  id?: string
}

/** Headline whose lines each rise out of an overflow-hidden mask. */
export function SplitHeadline({ lines, as: Tag = 'h1', mutedLast = false, inView = false, breakLines = false, className = '', id }: Props) {
  const MotionTag = motion[Tag]
  const trigger = inView
    ? { whileInView: 'show', viewport: inViewOptions }
    : { animate: 'show' }

  return (
    <MotionTag id={id} initial="hidden" {...trigger} className={className}>
      {lines.map((line, i) => (
        <span key={line}>
          {i > 0 && (breakLines ? <>{' '}<br /></> : ' ')}
          <span className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              custom={i}
              variants={lineRise}
              className={`inline-block text-balance ${mutedLast && i === lines.length - 1 ? 'text-tx-3' : ''}`}
            >
              {line}
            </motion.span>
          </span>
        </span>
      ))}
    </MotionTag>
  )
}
