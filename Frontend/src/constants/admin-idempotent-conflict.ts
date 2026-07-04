/** Mirrors backend admin mutation idempotent conflict codes */
export const ADMIN_IDEMPOTENT_CONFLICT_CODE = {
  VERIFICATION_ALREADY_HANDLED: 'VERIFICATION_ALREADY_HANDLED',
  ALREADY_REVOKED: 'ALREADY_REVOKED',
  ALREADY_FLAGGED: 'ALREADY_FLAGGED',
  ALREADY_SUSPENDED: 'ALREADY_SUSPENDED',
} as const

const ADMIN_IDEMPOTENT_CONFLICT_CODES = new Set<string>(
  Object.values(ADMIN_IDEMPOTENT_CONFLICT_CODE),
)

export function isAdminIdempotentConflictCode(code: string): boolean {
  return ADMIN_IDEMPOTENT_CONFLICT_CODES.has(code)
}
