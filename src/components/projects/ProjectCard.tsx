import { ArrowUpRight, Globe } from 'lucide-react'
import { Tag } from '@/components/ui/Tag'
import { ctaLabel, linkLabel, projectsSection, type Project } from '@/content/site'
import { ProjectCover } from './ProjectCover'

// content-visibility: the browser skips style/layout/paint for cards far off screen until they near the viewport.
// Only the height is estimated; the width always comes from the grid.
const card =
  'group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-s1 ' +
  '[content-visibility:auto] [contain-intrinsic-block-size:auto_640px] ' +
  'transition-transform duration-500 ease-out-soft motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1'

/**
 * A project with a url links out in a new tab; one without is a plain <article>.
 * Both get the same hover visuals.
 */
export function ProjectCard({ project }: { project: Project }) {
  const live = project.url !== null
  const cta = ctaLabel(project)
  const descId = `${project.slug}-desc`

  const body = (
    <>
      {/* Border brightens on hover through an overlay, so only opacity animates */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-card border border-line-2 opacity-0 transition-opacity duration-350 group-hover:opacity-100 group-focus-visible:opacity-100"
      />
      <div className="relative">
        <ProjectCover project={project} />
        <span
          aria-hidden="true"
          className="absolute top-[18px] right-[18px] inline-flex h-9 -translate-y-1.5 items-center gap-1.5 rounded-full bg-tx px-3.5 text-[13.5px] font-medium text-bg opacity-0 transition-[opacity,translate] duration-450 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:translate-y-0"
        >
          {cta}
          {live && <ArrowUpRight size={14} strokeWidth={1.8} />}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-6 pt-[22px] pb-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-h3">{project.name}</h3>
          <span className="text-label">{project.year}</span>
        </div>
        <p id={descId} className="text-tx-2">
          {project.description}
        </p>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <span className="flex min-w-0 items-center gap-2 font-mono text-[12.5px] text-tx-2">
            <Globe size={14} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
            <span className="truncate">
              {linkLabel(project)}
              {!live && <span className="sr-only">{projectsSection.comingSoonSeparator}{cta}</span>}
            </span>
          </span>
          <span aria-hidden={!live || undefined} className="flex shrink-0 items-center gap-1.5 text-sm font-medium">
            {cta}
            {live && <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />}
          </span>
        </div>
      </div>
    </>
  )

  if (project.url) {
    return (
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={projectsSection.opensLabel(project.name, linkLabel(project))}
        aria-describedby={descId}
        className={card}
      >
        {body}
      </a>
    )
  }
  return <article className={card}>{body}</article>
}
