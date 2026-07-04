/** sessionStorage key — set before a one-time full reload on stale chunk failure */
export const CHUNK_RELOAD_SESSION_KEY = 'sangira_chunk_reload' as const

export const CHUNK_RELOAD_CONTENT = {
  title: 'Update available',
  description:
    'The app was updated while this page was open. Reload to fetch the latest version.',
  reloadButton: 'Reload page',
} as const
