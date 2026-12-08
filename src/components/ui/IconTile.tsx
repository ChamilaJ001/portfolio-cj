import type { LucideIcon } from 'lucide-react'

type Props = { icon: LucideIcon; accent?: boolean; className?: string }

export function IconTile({ icon: Icon, accent = false, className = '' }: Props) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-9 flex-none place-items-center rounded-[10px] ${accent ? 'bg-accent-soft text-accent' : 'bg-s3 text-tx'} ${className}`}
    >
      <Icon size={18} strokeWidth={1.8} />
    </span>
  )
}
