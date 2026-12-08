import type { Project } from '@/content/site'

/** "/projects/x.jpg" → the -720/-1440 WebP copies made by scripts/images.mjs */
const srcSetFor = (src: string) => {
  const base = src.replace(/.(jpe?g|png)$/i, '')
  return base === src ? undefined : `${base}-720.webp 720w, ${base}-1440.webp 1440w`
}

/** Rendered screenshot width: 82% of a card (2 columns ≥ 768px, max container 1240px) */
const sizes = '(min-width: 1240px) 472px, (min-width: 768px) 38vw, 82vw'

/** Shared hover motion for whatever sits on the cover (driven by the card's `group`). */
const lift =
  'origin-bottom transition-transform duration-800 ease-out-soft motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-visible:-translate-y-1 motion-safe:group-focus-visible:scale-[1.04]'

const bar = 'block rounded-md bg-ink/8'

function WebSkeleton({ name, accent }: { name: string; accent: string }) {
  return (
    <div aria-hidden="true" className={`flex aspect-[16/10] w-full flex-col gap-2.5 overflow-hidden rounded-t-shot bg-paper/92 p-3.5 shadow-shot ${lift}`}>
      <div className="flex items-center gap-1.5">
        <span className={`${bar} size-[22px]`} style={{ background: accent }} />
        <span className={`${bar} h-2.5 w-[70px]`} />
        <span className="grow" />
        <span className={`${bar} h-2.5 w-10 max-sm:hidden`} />
        <span className={`${bar} h-2.5 w-10`} />
        <span className="block h-[22px] w-14 rounded-full" style={{ background: accent }} />
      </div>
      <div className="flex min-h-0 flex-1 items-stretch gap-2.5">
        <div className="flex min-w-0 flex-[1.3] flex-col justify-[safe_center] gap-2">
          <span className="line-clamp-2 shrink-0 text-[clamp(14px,3.8cqw,22px)] leading-tight font-bold tracking-[-0.03em] text-ink">{name}</span>
          <span className={`${bar} h-2 w-[90%] shrink-0`} />
          <span className={`${bar} h-2 w-[70%] shrink-0`} />
          <span className="mt-1.5 block h-5 w-[84px] shrink-0 rounded-full" style={{ background: accent }} />
        </div>
        <span className="block flex-1 rounded-lg opacity-85" style={{ background: accent }} />
      </div>
      <div className="flex gap-2">
        <span className={`${bar} h-[clamp(18px,6.6cqw,38px)] flex-1`} />
        <span className={`${bar} h-[clamp(18px,6.6cqw,38px)] flex-1`} />
        <span className={`${bar} h-[clamp(18px,6.6cqw,38px)] flex-1`} />
      </div>
    </div>
  )
}

function PhoneSkeleton({ name, accent }: { name: string; accent: string }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto aspect-[9/18] w-[34%] rounded-t-[22px] bg-ink px-2 pt-2 shadow-shot transition-transform duration-800 ease-out-soft motion-safe:group-hover:-translate-y-1.5 motion-safe:group-focus-visible:-translate-y-1.5"
    >
      <div className="flex h-full flex-col gap-[9px] overflow-hidden rounded-t-[15px] px-3 py-4" style={{ background: accent }}>
        <span className="line-clamp-2 shrink-0 text-[clamp(11px,2.6cqw,15px)] leading-tight font-bold tracking-[-0.02em] text-ink">{name}</span>
        <span className="block h-[clamp(28px,12cqw,70px)] shrink-0 rounded-xl bg-ink/14" />
        <span className="block h-2 w-4/5 shrink-0 rounded bg-ink/18" />
        <span className="block h-2 w-3/5 shrink-0 rounded bg-ink/18" />
        <span className="block h-[clamp(16px,7.5cqw,44px)] shrink-0 rounded-[10px] bg-paper/60" />
        <span className="block h-[clamp(16px,7.5cqw,44px)] shrink-0 rounded-[10px] bg-paper/60" />
      </div>
    </div>
  )
}

/** Cover area of a project card: screenshot, or a drawn browser / phone placeholder, on the project's coverBg. */
export function ProjectCover({ project }: { project: Project }) {
  const { cover, coverBg, name } = project
  return (
    // @container: placeholder text scales with the cover width (cqw)
    <div className="@container relative flex aspect-[16/11] items-end overflow-hidden px-[9%] pt-[9%]" style={{ background: coverBg }}>
      {cover.kind === 'image' && (
        <div className={`w-full overflow-hidden rounded-t-shot shadow-shot ${lift}`}>
          <img
            src={cover.src}
            srcSet={srcSetFor(cover.src)}
            sizes={sizes}
            alt={cover.alt}
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
            className="block aspect-[16/10] h-auto w-full object-cover object-left-top"
          />
        </div>
      )}
      {cover.kind === 'web' && <WebSkeleton name={name} accent={cover.accent} />}
      {cover.kind === 'app' && <PhoneSkeleton name={name} accent={cover.accent} />}
    </div>
  )
}
