import { useAuth } from '../../auth'
import { isPortalRole } from '../../constants/portal-roles'
import { SangiraLogoLink } from './sangira-logo-link'
import { SangiraPortalLogoLink } from './sangira-portal-logo-link'

type SangiraAuthLogoLinkProps = {
  className?: string
  linkClassName?: string
  size?: 'nav' | 'lg' | 'xl'
}

/** Landing link when guest; dashboard link when authenticated (e.g. header-minimal). */
export function SangiraAuthLogoLink(props: SangiraAuthLogoLinkProps) {
  const { state } = useAuth()

  if (state.status === 'authed' && isPortalRole(state.user.role)) {
    return <SangiraPortalLogoLink role={state.user.role} {...props} />
  }

  return <SangiraLogoLink {...props} />
}
