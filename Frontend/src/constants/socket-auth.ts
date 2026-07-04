/** Socket.io handshake rejection when the access-token cookie is missing or invalid. */
export const SOCKET_AUTH_CONNECT_ERROR = 'Unauthorized' as const

export const SOCKET_AUTH_RECOVERY_MAX_ATTEMPTS = 5

export const SOCKET_AUTH_RECOVERY_BASE_DELAY_MS = 1000
