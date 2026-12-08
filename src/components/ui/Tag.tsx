import type { ComponentPropsWithoutRef } from 'react'

export function Tag({ className = '', ...rest }: ComponentPropsWithoutRef<'span'>) {
  return (
    <span
      {...rest}
      className={`inline-flex h-[26px] items-center whitespace-nowrap rounded-full border border-line bg-s2 px-2.5 text-[12.5px] text-tx-2 ${className}`}
    />
  )
}
