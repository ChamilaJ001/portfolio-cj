import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { ArrowRight, type LucideIcon } from 'lucide-react'

type Variant = 'primary' | 'secondary'
type Size = 'md' | 'sm'

type OwnProps = {
  variant?: Variant
  size?: Size
  /** Icon before the label */
  icon?: LucideIcon
  /** Icon after the label that nudges right on hover. `true` = arrow right */
  arrow?: boolean | LucideIcon
  children: ReactNode
}

type AnchorProps = OwnProps & Omit<ComponentPropsWithoutRef<'a'>, keyof OwnProps> & { href: string }
type ButtonProps = OwnProps & Omit<ComponentPropsWithoutRef<'button'>, keyof OwnProps> & { href?: undefined }

export type Props = AnchorProps | ButtonProps

const base =
  'group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border font-medium cursor-pointer ' +
  'transition-[background-color,color,border-color] duration-250 disabled:cursor-not-allowed disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'border-transparent bg-tx text-bg hover:bg-accent hover:text-on-accent',
  secondary: 'border-line-2 bg-s1 text-tx hover:border-tx-3 hover:bg-s2',
}

const sizes: Record<Size, string> = {
  md: 'h-[46px] px-5 text-[15px]',
  sm: 'h-[38px] px-[15px] text-sm',
}

export function Button(props: Props) {
  const { variant = 'primary', size = 'md', icon: Icon, arrow, children, className = '', ...rest } = props
  const Trailing = arrow === true ? ArrowRight : arrow || null
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  const content = (
    <>
      {Icon && <Icon size={16} strokeWidth={1.8} aria-hidden="true" />}
      {children}
      {Trailing && (
        <Trailing
          size={16}
          strokeWidth={1.8}
          aria-hidden="true"
          className="transition-transform duration-350 ease-out-soft motion-safe:group-hover:translate-x-[3px]"
        />
      )}
    </>
  )

  if (rest.href !== undefined) {
    return (
      <a {...(rest as Omit<AnchorProps, keyof OwnProps>)} className={cls}>
        {content}
      </a>
    )
  }
  const { type = 'button', ...buttonRest } = rest as Omit<ButtonProps, keyof OwnProps>
  return (
    <button {...buttonRest} type={type} className={cls}>
      {content}
    </button>
  )
}
