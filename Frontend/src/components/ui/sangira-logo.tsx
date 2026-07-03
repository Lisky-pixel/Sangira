import sangiraLogo from '../../assets/sangira-logo.png'
import { cn } from '../../lib/utils'

const LOGO_IMAGE_CLASS = {
  nav: 'h-10',
  lg: 'h-12',
  xl: 'h-14 sm:h-16',
} as const

type SangiraLogoSize = keyof typeof LOGO_IMAGE_CLASS

type SangiraLogoProps = {
  className?: string
  size?: SangiraLogoSize
}

export function SangiraLogo({ className, size = 'nav' }: SangiraLogoProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center leading-none',
        className,
      )}
    >
      <img
        src={sangiraLogo}
        alt="Sangira"
        draggable={false}
        className={cn('w-auto object-contain', LOGO_IMAGE_CLASS[size])}
      />
    </span>
  )
}
