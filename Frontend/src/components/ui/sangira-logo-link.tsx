import { Link } from 'react-router'
import { LOGO_LINK_ARIA_LABEL } from '../../constants/logo-link'
import { ROUTES } from '../../routes/paths'
import { cn } from '../../lib/utils'
import { SangiraLogo } from './sangira-logo'

type SangiraLogoLinkProps = {
  className?: string
  linkClassName?: string
  size?: 'nav' | 'lg' | 'xl'
}

export function SangiraLogoLink({
  className,
  linkClassName,
  size = 'nav',
}: SangiraLogoLinkProps) {
  return (
    <Link
      to={ROUTES.HOME}
      aria-label={LOGO_LINK_ARIA_LABEL.LANDING}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center',
        linkClassName,
      )}
    >
      <SangiraLogo size={size} className={className} />
    </Link>
  )
}
