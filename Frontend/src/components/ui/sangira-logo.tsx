import sangiraLogo from '../../assets/sangira-logo.png'
import { cn } from '../../lib/utils'

/**
 * Horizontal wordmark centered in a square PNG with transparent padding.
 * Render tall for legibility; negative horizontal margin trims side padding.
 */
const LOGO_IMAGE_CLASS = {
  nav: 'h-[5.5rem] -mx-3',
  lg: 'h-32 -mx-4',
  xl: 'h-40 -mx-4 sm:h-44',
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
        className={cn(
          'w-auto max-w-none object-contain object-center',
          LOGO_IMAGE_CLASS[size],
        )}
      />
    </span>
  )
}
