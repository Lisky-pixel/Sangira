import sangiraLogo from '../../assets/sangira-logo.png'
import { cn } from '../../lib/utils'

/**
 * Horizontal wordmark centered in a square PNG with transparent padding.
 * Render the asset taller than the layout box and clip in a fixed-height
 * container so the visible logo reads at nav scale without growing headers.
 */
const LOGO_SIZE = {
  nav: {
    container: 'h-8',
    image: 'h-14 -mx-1.5',
  },
  lg: {
    container: 'h-10',
    image: 'h-[3.75rem] -mx-2',
  },
  xl: {
    container: 'h-14 sm:h-16',
    image: 'h-24 -mx-2 sm:h-28',
  },
} as const

type SangiraLogoSize = keyof typeof LOGO_SIZE

type SangiraLogoProps = {
  className?: string
  size?: SangiraLogoSize
}

export function SangiraLogo({ className, size = 'nav' }: SangiraLogoProps) {
  const layout = LOGO_SIZE[size]

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden leading-none',
        layout.container,
        className,
      )}
    >
      <img
        src={sangiraLogo}
        alt="Sangira"
        draggable={false}
        className={cn(
          'w-auto max-w-none object-contain object-center',
          layout.image,
        )}
      />
    </span>
  )
}
