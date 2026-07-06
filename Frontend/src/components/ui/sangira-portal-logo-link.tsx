import { Link } from 'react-router'
import type { PortalRole } from '../../constants/portal-roles'
import { resolvePortalRoute } from '../../constants/portal-routes'
import { LOGO_LINK_ARIA_LABEL } from '../../constants/logo-link'
import { cn } from '../../lib/utils'
import { SangiraLogo } from './sangira-logo'

type SangiraPortalLogoLinkProps = {
  className?: string
  linkClassName?: string
  role: PortalRole
  size?: 'nav' | 'lg' | 'xl'
}

export function SangiraPortalLogoLink({
  className,
  linkClassName,
  role,
  size = 'nav',
}: SangiraPortalLogoLinkProps) {
  return (
    <Link
      to={resolvePortalRoute(role)}
      aria-label={LOGO_LINK_ARIA_LABEL.DASHBOARD}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center',
        linkClassName,
      )}
    >
      <SangiraLogo size={size} className={className} />
    </Link>
  )
}
