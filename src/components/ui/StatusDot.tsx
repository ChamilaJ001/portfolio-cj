/** Green availability dot with a soft repeating ping ring. Decorative: pair it with text. */
export function StatusDot({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative size-[7px] flex-none rounded-full bg-ok after:absolute after:-inset-1 after:rounded-full after:border-[1.5px] after:border-ok after:opacity-0 after:animate-ping-soft ${className}`}
    />
  )
}
