import { useEffect, useState, type KeyboardEvent } from 'react'
import { motion } from 'motion/react'
import { ProjectGrid } from '@/components/projects/ProjectGrid'
import { FilterTab } from '@/components/ui/FilterTab'
import { Pagination } from '@/components/ui/Pagination'
import { countFor, filters, projects, projectsSection, type Category } from '@/content/site'
import { fadeUp, inView } from '@/lib/motion'
import { scrollToHash, useLenis } from '@/lib/smoothScroll'

type FilterId = 'all' | Category

const SECTION_ID = 'projects'

type View = { filter: FilterId; page: number }

const filtered = (filter: FilterId) =>
  filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))

const pageCount = (filter: FilterId) => Math.max(1, Math.ceil(filtered(filter).length / projectsSection.perPage))

/** Reads "#projects?f=ai&p=2" → { filter: "ai", page: 2 }; unknown or out-of-range values fall back to all / 1. */
function viewFromHash(): View {
  const [id, query = ''] = window.location.hash.slice(1).split('?')
  if (id !== SECTION_ID) return { filter: 'all', page: 1 }
  const params = new URLSearchParams(query)
  const filter = filters.find((x) => x.id === params.get('f'))?.id ?? 'all'
  const page = Math.min(Math.max(1, Number.parseInt(params.get('p') ?? '1', 10) || 1), pageCount(filter))
  return { filter, page }
}

/** { filter: "ai", page: 2 } → "#projects?f=ai&p=2" (defaults left out) */
function hashFor({ filter, page }: View) {
  const params = new URLSearchParams()
  if (filter !== 'all') params.set('f', filter)
  if (page > 1) params.set('p', String(page))
  const query = params.toString()
  return `#${SECTION_ID}${query ? `?${query}` : ''}`
}

const tabId = (id: FilterId) => `filter-${id}`

export function Projects() {
  const [{ filter, page }, setView] = useState<View>(viewFromHash)
  const lenis = useLenis()
  const matching = filtered(filter)
  const pages = pageCount(filter)
  const { perPage } = projectsSection
  const visible = matching.slice((page - 1) * perPage, page * perPage)

  // Back/forward or an edited URL changes the filter and page too
  useEffect(() => {
    // Tidy a shared link whose filter or page was out of range (e.g. ?p=9 → page 1)
    if (window.location.hash.startsWith(`#${SECTION_ID}?`)) {
      const fixed = hashFor(viewFromHash())
      if (fixed !== window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search + fixed)
    }
    const onHash = () => setView(viewFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const show = (next: View) => {
    setView(next)
    history.replaceState(null, '', window.location.pathname + window.location.search + hashFor(next))
  }

  // A new filter starts again at page 1
  const pick = (id: FilterId) => show({ filter: id, page: 1 })

  // Changing page brings the section heading back into view (the new cards start at the top) and moves
  // focus to it, so keyboard users continue into the new cards instead of losing focus on a disabled button
  const goToPage = (n: number) => {
    show({ filter, page: n })
    document.getElementById('projects-title')?.focus({ preventScroll: true })
    if (document.getElementById(SECTION_ID)!.getBoundingClientRect().top < 0) {
      scrollToHash(`#${SECTION_ID}`, lenis.current, { focus: false })
    }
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
            <h2 id="projects-title" tabIndex={-1} className="text-h2">
              {projectsSection.title} <span className="text-tx-3">({matching.length})</span>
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
          {projectsSection.shown(matching.length, page, pages)}
        </p>

        <ProjectGrid projects={visible} id="projects-grid" labelledBy={tabId(filter)} />

        <Pagination
          page={page}
          pages={pages}
          onChange={goToPage}
          labels={projectsSection.pagination}
          controls="projects-grid"
          className="mt-10"
        />
      </div>
    </section>
  )
}
