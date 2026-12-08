import { profile } from '@/content/site'

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <a href="#top" onClick={onClick} className="flex shrink-0 items-center gap-2.5 text-[17px] font-semibold tracking-[-0.02em]">
      <span aria-hidden="true" className="grid size-[30px] place-items-center rounded-[9px] bg-tx text-xs font-bold text-bg">
        {profile.initials}
      </span>
      {profile.name}
    </a>
  )
}
