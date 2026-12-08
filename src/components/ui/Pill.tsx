import type { ComponentPropsWithoutRef } from 'react'

export function Pill({ className = '', ...rest }: ComponentPropsWithoutRef<'span'>) {
  return (
    <span
      {...rest}
      className={`inline-flex h-8 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-s1 px-3.5 text-[13.5px] text-tx-2 ${className}`}
    />
  )
}
