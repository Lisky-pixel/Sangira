import { isRouteErrorResponse, useRouteError } from 'react-router'
import { isChunkLoadError } from '../../lib/lazy-with-retry'
import { ChunkLoadErrorFallback } from './chunk-load-error'

export function RouteErrorBoundary() {
  const error = useRouteError()

  if (isChunkLoadError(error)) {
    return <ChunkLoadErrorFallback />
  }

  const message = isRouteErrorResponse(error)
    ? error.statusText || 'Something went wrong'
    : error instanceof Error
      ? error.message
      : 'Something went wrong'

  return (
    <div className="bg-cream flex min-h-screen items-center justify-center px-4 font-sans">
      <div className="border-border max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-charcoal font-display text-xl font-bold">
          Unexpected error
        </h1>
        <p className="text-body mt-3 text-sm leading-relaxed">{message}</p>
      </div>
    </div>
  )
}
