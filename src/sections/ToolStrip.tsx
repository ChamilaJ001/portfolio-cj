import { motion } from 'motion/react'
import { Marquee } from '@/components/ui/Marquee'
import { tools, toolsLabel } from '@/content/site'
import { fade } from '@/lib/motion'

/** Full-width band of tools that scrolls as a marquee and pauses on hover. Fades in after the hero (0.85 s). */
export function ToolStrip() {
  return (
    <motion.div className="mt-[72px]" variants={fade} custom={0.85} initial="hidden" animate="show">
      <Marquee label={toolsLabel} className="border-y border-line py-5">
        {tools.map((tool) => (
          <span key={tool} className="flex items-center gap-12 whitespace-nowrap font-mono text-sm text-tx-3">
            {tool}
            <span aria-hidden="true" className="text-line-2">
              ✦
            </span>
          </span>
        ))}
      </Marquee>
    </motion.div>
  )
}
