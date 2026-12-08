import { useRef } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import type { Project } from '@/content/site'
import { ease, fadeUp, inView } from '@/lib/motion'
import { ProjectCard } from './ProjectCard'

type Props = { projects: Project[]; id: string; labelledBy: string }

/**
 * 2 columns ≥ 768px, 1 below. Cards fade up 50 ms apart the first time the grid
 * scrolls into view; on a filter change, staying cards glide to their new place,
 * leaving cards fade out and arriving cards fade up in order.
 */
export function ProjectGrid({ projects, id, labelledBy }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const revealed = useInView(ref, inView)

  return (
    <div ref={ref} id={id} role="tabpanel" aria-labelledby={labelledBy} className="relative grid grid-cols-1 gap-6 md:grid-cols-2">
      <AnimatePresence mode="popLayout" initial={false}>
        {projects.map((project, i) => (
          <motion.div
            key={project.slug}
            layout="position"
            variants={fadeUp}
            custom={0.05 + i * 0.05}
            initial="hidden"
            animate={revealed ? 'show' : 'hidden'}
            exit={{ opacity: 0, transition: { duration: 0.25, ease } }}
            transition={{ layout: { duration: 0.6, ease } }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
