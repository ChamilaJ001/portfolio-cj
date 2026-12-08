import { useEffect, useState, type KeyboardEvent } from 'react'
import { motion } from 'motion/react'
import { ProjectGrid } from '@/components/projects/ProjectGrid'
import { FilterTab } from '@/components/ui/FilterTab'
import { countFor, filters, projects, projectsSection, type Category } from '@/content/site'
import { fadeUp, inView } from '@/lib/motion'

type FilterId = 'all' | Category

const SECTION_ID = 'projects'

/** Reads "#projects?f=ai" → "ai"; anything unknown → "all". */
function filterFromHash(): FilterId {
  const [id, query = ''] = window.location.hash.slice(1).split('?')
  if (id !== SECTION_ID) return 'all'
  const f = new URLSearchParams(query).get('f')
  return filters.find((x) => x.id === f)?.id ?? 'all'
}

const tabId = (id: FilterId) => `filter-${id}`

export function Projects() {
  const [filter, setFilter] = useState<FilterId>(filterFromHash)
  const visible = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))

  // Back/forward or an edited URL changes the filter too
  useEffect(() => {
    const onHash = () => setFilter(filterFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const pick = (id: FilterId) => {
    setFilter(id)
    const hash = id === 'all' ? `#${SECTION_ID}` : `#${SECTION_ID}?f=${id}`
    history.replaceState(null, '', window.location.pathname + window.location.search + hash)
  }

  // Arrow keys / Home / End move between tabs (roving tabindex)
  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = filters.findIndex((f) => f.id === filter)
    const next =
      e.key === 'ArrowRight' ? (i + 1) % filters.length
      : e.key === 'ArrowLeft' ? (i - 1 + filters.length) % filters.length
      : e.key === 'Home' ? 0
      : e.key === 'End' ? filters.length - 1
      : -1
    if (next < 0) return
    e.preventDefault()
    pick(filters[next].id)
    document.getElementById(tabId(filters[next].id))?.focus()
  }

  return (
    <section id={SECTION_ID} aria-labelledby="projects-title" className="pt-24 pb-10">
      <div className="wrap">
        <motion.div
          className="mb-8 flex flex-wrap items-end justify-between gap-6"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={inView}
        >
          <div className="flex flex-col gap-2.5">
            <span className="text-label">{projectsSection.eyebrow}</span>
            <h2 id="projects-title" className="text-h2">
              {projectsSection.title} <span className="text-tx-3">({visible.length})</span>
            </h2>
          </div>
          <div role="tablist" aria-label={projectsSection.filterLabel} onKeyDown={onTabKey} className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <FilterTab
                key={f.id}
                id={tabId(f.id)}
                aria-controls="projects-grid"
                label={f.label}
                count={countFor(f.id)}
                active={filter === f.id}
                onClick={() => pick(f.id)}
              />
            ))}
          </div>
        </motion.div>

        <p className="sr-only" aria-live="polite">
          {projectsSection.shown(visible.length)}
        </p>

        <ProjectGrid projects={visible} id="projects-grid" labelledBy={tabId(filter)} />
      </div>
    </section>
  )
}
