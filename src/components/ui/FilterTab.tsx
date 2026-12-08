import type { ComponentPropsWithoutRef } from 'react'

type Props = Omit<ComponentPropsWithoutRef<'button'>, 'children' | 'role'> & {
  label: string
  count: number
  active: boolean
}

/** One tab in a role="tablist" filter row. */
export function FilterTab({ label, count, active, className = '', ...rest }: Props) {
  return (
    <button
      type="button"
      {...rest}
      role="tab"
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      className={`inline-flex h-[38px] cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-[background-color,color,border-color] duration-250 ${
        active ? 'border-tx bg-tx text-bg' : 'border-line bg-transparent text-tx-2 hover:border-line-2 hover:text-tx'
      } ${className}`}
    >
      {label}
      {/* 70% (not 55%) keeps the count above 4.5:1 on both the active and idle tab */}
      <span className="text-xs font-medium opacity-70">{count}</span>
    </button>
  )
}
