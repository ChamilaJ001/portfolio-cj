import { ChevronLeft, ChevronRight } from 'lucide-react'

type Labels = { label: string; previous: string; next: string; page: (n: number) => string }

type Props = {
  page: number
  pages: number
  onChange: (page: number) => void
  labels: Labels
  /** id of the region the buttons update */
  controls?: string
  className?: string
}

const pill =
  'inline-flex h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-full border text-sm font-medium ' +
  'transition-[background-color,color,border-color] duration-250 disabled:cursor-not-allowed disabled:opacity-40'
const idle = 'border-line bg-transparent text-tx-2 hover:border-line-2 hover:text-tx disabled:hover:border-line disabled:hover:text-tx-2'

/** Previous · 1 2 3 · Next. Renders nothing when there is only one page. */
export function Pagination({ page, pages, onChange, labels, controls, className = '' }: Props) {
  if (pages <= 1) return null
  const numbers = Array.from({ length: pages }, (_, i) => i + 1)

  return (
    <nav aria-label={labels.label} className={`flex flex-wrap items-center justify-center gap-2 ${className}`}>
      <button
        type="button"
        className={`${pill} ${idle} px-4`}
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-controls={controls}
      >
        <ChevronLeft size={16} strokeWidth={1.8} aria-hidden="true" />
        <span className="max-sm:sr-only">{labels.previous}</span>
      </button>

      <ul className="flex items-center gap-2">
        {numbers.map((n) => {
          const current = n === page
          return (
            <li key={n}>
              <button
                type="button"
                className={`${pill} size-[38px] ${current ? 'border-tx bg-tx text-bg' : idle}`}
                onClick={() => onChange(n)}
                aria-label={labels.page(n)}
                aria-current={current ? 'page' : undefined}
                aria-controls={controls}
              >
                {n}
              </button>
            </li>
          )
        })}
      </ul>

      <button
        type="button"
        className={`${pill} ${idle} px-4`}
        onClick={() => onChange(page + 1)}
        disabled={page === pages}
        aria-controls={controls}
      >
        <span className="max-sm:sr-only">{labels.next}</span>
        <ChevronRight size={16} strokeWidth={1.8} aria-hidden="true" />
      </button>
    </nav>
  )
}
