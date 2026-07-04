import { ACCOUNT_STATUS } from '../constants/account-status'
import {
  ADMIN_USER_ACTION,
  type AdminUserAction,
} from '../constants/admin-users'
import { isAdminIdempotentConflictCode } from '../constants/admin-idempotent-conflict'
import { VERIFICATION_STATUS } from '../constants/verification-status'
import { ApiError } from '../services/api-error'
import { adminPortalService } from '../services/admin-portal-service'
import type { AdminUserDetail } from '../types/admin-users'
import type {
  VerificationDecisionResult,
  VerificationDetail,
} from '../types/admin-verification'

export type VerificationReviewIntent = 'approve' | 'reject'

export type IdempotentConflictOutcome<T> =
  | { kind: 'success'; value: T }
  | { kind: 'conflict' }
  | { kind: 'unhandled' }

export function isAdminIdempotentConflict(error: unknown): error is ApiError {
  if (!(error instanceof ApiError)) {
    return false
  }

  return (
    error.afterAuthRetryConflict === true ||
    isAdminIdempotentConflictCode(error.code)
  )
}

function verificationStatusMatchesIntent(
  status: VerificationDetail['status'],
  intent: VerificationReviewIntent,
): boolean {
  if (intent === 'approve') {
    return status === VERIFICATION_STATUS.APPROVED
  }

  return status === VERIFICATION_STATUS.REJECTED
}

function adminUserMatchesIntent(
  user: AdminUserDetail,
  intent: AdminUserAction,
): boolean {
  switch (intent) {
    case ADMIN_USER_ACTION.FLAG:
      return user.accountStatus === ACCOUNT_STATUS.FLAGGED
    case ADMIN_USER_ACTION.SUSPEND:
      return user.accountStatus === ACCOUNT_STATUS.SUSPENDED
    case ADMIN_USER_ACTION.REVOKE_VERIFICATION:
      return user.verificationStatus === VERIFICATION_STATUS.REVOKED
    default:
      return false
  }
}

export async function resolveVerificationIdempotentConflict(
  error: unknown,
  input: {
    applicationId: string
    intent: VerificationReviewIntent
  },
): Promise<IdempotentConflictOutcome<VerificationDecisionResult>> {
  if (!isAdminIdempotentConflict(error)) {
    return { kind: 'unhandled' }
  }

  try {
    const [application, pendingCount] = await Promise.all([
      adminPortalService.getVerificationDetail(input.applicationId),
      adminPortalService.getPendingVerificationCount(),
    ])

    if (!verificationStatusMatchesIntent(application.status, input.intent)) {
      return { kind: 'conflict' }
    }

    return {
      kind: 'success',
      value: { application, pendingCount },
    }
  } catch {
    return { kind: 'unhandled' }
  }
}

export async function resolveAdminUserIdempotentConflict(
  error: unknown,
  input: {
    userId: string
    intent: AdminUserAction
  },
): Promise<IdempotentConflictOutcome<AdminUserDetail>> {
  if (!isAdminIdempotentConflict(error)) {
    return { kind: 'unhandled' }
  }

  try {
    const user = await adminPortalService.getUserDetail(input.userId)

    if (!adminUserMatchesIntent(user, input.intent)) {
      return { kind: 'conflict' }
    }

    return { kind: 'success', value: user }
  } catch {
    return { kind: 'unhandled' }
  }
}
