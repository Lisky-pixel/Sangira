import { CHUNK_RELOAD_CONTENT, CHUNK_RELOAD_SESSION_KEY } from '../../constants/chunk-reload'
import { Button } from '../ui/button'

export function ChunkLoadErrorFallback() {
  const handleReload = () => {
    try {
      sessionStorage.removeItem(CHUNK_RELOAD_SESSION_KEY)
    } catch {
      // ignore
    }
    window.location.reload()
  }

  return (
    <div className="bg-cream flex min-h-screen items-center justify-center px-4 font-sans">
      <div className="border-border max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-charcoal font-display text-xl font-bold">
          {CHUNK_RELOAD_CONTENT.title}
        </h1>
        <p className="text-body mt-3 text-sm leading-relaxed">
          {CHUNK_RELOAD_CONTENT.description}
        </p>
        <Button type="button" className="mt-6" onClick={handleReload}>
          {CHUNK_RELOAD_CONTENT.reloadButton}
        </Button>
      </div>
    </div>
  )
}
