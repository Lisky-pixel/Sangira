import { useEffect } from 'react'
import { refreshAuthSession } from '../services/api-client'

const ADMIN_SESSION_REFRESH_INTERVAL_MS = 12 * 60 * 1000

function refreshAdminSessionSilently() {
  void refreshAuthSession().catch(() => {
    // Auth provider handles hard failures (redirect to sign-in)
  })
}

/** Proactively refresh the admin access token before idle expiry. */
export function useAdminSessionRefresh() {
  useEffect(() => {
    const onFocus = () => {
      refreshAdminSessionSilently()
    }

    window.addEventListener('focus', onFocus)

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        refreshAdminSessionSilently()
      }
    }, ADMIN_SESSION_REFRESH_INTERVAL_MS)

    return () => {
      window.removeEventListener('focus', onFocus)
      window.clearInterval(intervalId)
    }
  }, [])
}
