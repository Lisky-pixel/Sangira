import sangiraLogo from '../../assets/sangira-logo.png'
import { cn } from '../../lib/utils'

const SIZE_CLASS = {
  nav: 'h-8',
  lg: 'h-10 sm:h-11',
  xl: 'h-14 sm:h-16',
} as const

type SangiraLogoSize = keyof typeof SIZE_CLASS

type SangiraLogoProps = {
  className?: string
  size?: SangiraLogoSize
}

export function SangiraLogo({ className, size = 'nav' }: SangiraLogoProps) {
  return (
    <img
      src={sangiraLogo}
      alt="Sangira"
      className={cn('w-auto object-contain', SIZE_CLASS[size], className)}
    />
  )
}
