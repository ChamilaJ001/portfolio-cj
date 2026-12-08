import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Tag } from '@/components/ui/Tag'
import { experience, type Job } from '@/content/site'
import { fadeUp, inView } from '@/lib/motion'

const reveal = { variants: fadeUp, initial: 'hidden', whileInView: 'show', viewport: inView } as const

function Company({ job }: { job: Job }) {
  if (!job.companyUrl) return <span>{job.company}</span>
  return (
    <a
      href={job.companyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="link-underline inline-flex items-center gap-1 transition-[color] hover:text-tx"
    >
      {job.company}
      <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

/** Roles, newest first: dates and place on the left, role, company and details on the right. */
export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="pt-[100px] pb-10">
      <div className="wrap">
        <motion.div className="mb-8 flex flex-col gap-2.5" {...reveal}>
          <span className="text-label">{experience.eyebrow}</span>
          <h2 id="experience-title" className="text-h2">
            {experience.title}
          </h2>
        </motion.div>

        <motion.ol className="rounded-card border border-line bg-s1" {...reveal} custom={0.08}>
          {experience.jobs.map((job, i) => (
            <li
              key={`${job.company}-${job.start}`}
              className={`grid gap-x-10 gap-y-3 px-7 py-6 md:grid-cols-[200px_minmax(0,1fr)] md:px-9 md:py-7 ${i > 0 ? 'border-t border-line' : ''}`}
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 md:flex-col md:gap-1">
                <span className="font-mono text-[12.5px] text-tx-2">
                  {job.start} – {job.end ?? experience.present}
                </span>
                <span className="text-sm text-tx-3">{job.location}</span>
              </div>

              <div className="flex min-w-0 flex-col gap-2">
                <h3 className="text-xl leading-tight font-semibold tracking-[-0.02em]">{job.role}</h3>
                <p className="text-tx-2">
                  <Company job={job} />
                </p>
                {job.summary && <p className="text-tx-2">{job.summary}</p>}
                {job.tags && job.tags.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {job.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}
