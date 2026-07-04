import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import { CHUNK_RELOAD_SESSION_KEY } from '../constants/chunk-reload'

const CHUNK_LOAD_ERROR_PATTERNS = [
  'Failed to fetch dynamically imported module',
  'Importing a module script failed',
  'error loading dynamically imported module',
  'Unable to preload CSS',
] as const

export function isChunkLoadError(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return typeof error === 'string' && CHUNK_LOAD_ERROR_PATTERNS.some((p) => error.includes(p))
  }

  return CHUNK_LOAD_ERROR_PATTERNS.some((pattern) =>
    error.message.includes(pattern),
  )
}

function clearChunkReloadFlag() {
  try {
    sessionStorage.removeItem(CHUNK_RELOAD_SESSION_KEY)
  } catch {
    // sessionStorage may be unavailable in private mode
  }
}

function hasChunkReloadFlag(): boolean {
  try {
    return sessionStorage.getItem(CHUNK_RELOAD_SESSION_KEY) === '1'
  } catch {
    return false
  }
}

function setChunkReloadFlag() {
  try {
    sessionStorage.setItem(CHUNK_RELOAD_SESSION_KEY, '1')
  } catch {
    // If storage is blocked, still attempt one reload
  }
}

function reloadForStaleChunk() {
  setChunkReloadFlag()
  window.location.reload()
}

function importWithChunkRetry<T extends ComponentType>(
  factory: () => Promise<{ default: T }>,
): Promise<{ default: T }> {
  return factory()
    .then((module) => {
      clearChunkReloadFlag()
      return module
    })
    .catch((error: unknown) => {
      if (!isChunkLoadError(error)) {
        throw error
      }

      if (!hasChunkReloadFlag()) {
        reloadForStaleChunk()
        return new Promise<{ default: T }>(() => {})
      }

      throw error
    })
}

export function lazyWithRetry<T extends ComponentType>(
  factory: () => Promise<{ default: T }>,
): LazyExoticComponent<T> {
  return lazy(() => importWithChunkRetry(factory))
}
