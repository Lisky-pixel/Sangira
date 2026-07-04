import { io, type Socket } from 'socket.io-client'
import {
  SOCKET_AUTH_CONNECT_ERROR,
  SOCKET_AUTH_RECOVERY_BASE_DELAY_MS,
  SOCKET_AUTH_RECOVERY_MAX_ATTEMPTS,
} from '../constants/socket-auth'
import { refreshAuthSession } from '../services/api-client'

const socketUrl = import.meta.env.VITE_API_URL

if (!socketUrl) {
  throw new Error('VITE_API_URL is not defined. Copy .env.example to .env.')
}

let socket: Socket | null = null
let connectionRefCount = 0
let authRecoveryInFlight = false
let authRecoveryAttempts = 0
let authRecoveryTimer: ReturnType<typeof setTimeout> | null = null
let authRecoveryListenersBound = false

function clearAuthRecoveryTimer() {
  if (authRecoveryTimer !== null) {
    clearTimeout(authRecoveryTimer)
    authRecoveryTimer = null
  }
}

function resetAuthRecoveryState() {
  clearAuthRecoveryTimer()
  authRecoveryInFlight = false
  authRecoveryAttempts = 0
}

function isSocketAuthError(error: Error) {
  return error.message === SOCKET_AUTH_CONNECT_ERROR
}

function authRecoveryDelayMs(attempt: number) {
  return SOCKET_AUTH_RECOVERY_BASE_DELAY_MS * 2 ** Math.max(0, attempt - 1)
}

async function recoverSocketAuth(client: Socket) {
  if (connectionRefCount === 0 || authRecoveryInFlight) {
    return
  }

  if (authRecoveryAttempts >= SOCKET_AUTH_RECOVERY_MAX_ATTEMPTS) {
    console.warn(
      '[Sangira socket] Auth handshake failed after max refresh attempts; realtime updates paused until reload.',
    )
    return
  }

  authRecoveryInFlight = true
  authRecoveryAttempts += 1
  const attempt = authRecoveryAttempts

  try {
    await new Promise<void>((resolve) => {
      authRecoveryTimer = setTimeout(
        () => resolve(),
        authRecoveryDelayMs(attempt),
      )
    })

    if (connectionRefCount === 0) {
      return
    }

    await refreshAuthSession()
    authRecoveryAttempts = 0

    if (connectionRefCount > 0 && !client.connected) {
      client.connect()
    }
  } catch {
    console.warn(
      '[Sangira socket] Session refresh failed; realtime updates paused until sign-in.',
    )
  } finally {
    authRecoveryInFlight = false
    authRecoveryTimer = null
  }
}

function bindAuthRecoveryListeners(client: Socket) {
  if (authRecoveryListenersBound) {
    return
  }

  authRecoveryListenersBound = true

  client.on('connect', () => {
    authRecoveryAttempts = 0
  })

  client.on('connect_error', (error: Error) => {
    if (!isSocketAuthError(error)) {
      return
    }

    void recoverSocketAuth(client)
  })
}

export function getSocketClient(): Socket {
  if (!socket) {
    socket = io(socketUrl, {
      withCredentials: true,
      autoConnect: false,
    })
    bindAuthRecoveryListeners(socket)
  }

  return socket
}

/** Retain a shared socket connection; disconnects only when all consumers release. */
export function retainSocketClient(): Socket {
  connectionRefCount += 1
  const client = getSocketClient()
  if (!client.connected) {
    client.connect()
  }
  return client
}

export function releaseSocketClient(): void {
  connectionRefCount = Math.max(0, connectionRefCount - 1)
  if (connectionRefCount === 0) {
    resetAuthRecoveryState()
    if (socket?.connected) {
      socket.disconnect()
    }
  }
}

export function connectSocketClient(): Socket {
  return retainSocketClient()
}

export function disconnectSocketClient(): void {
  releaseSocketClient()
}
