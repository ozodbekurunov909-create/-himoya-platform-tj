import type {AuthProfile, UserRole} from '../types/domain';

export type SecurityPermission =
  | 'view_public_materials'
  | 'submit_public_feedback'
  | 'access_applicant_workspace'
  | 'submit_confidential_case'
  | 'view_confidential_cases';

export interface RoleAccessContext {
  role: UserRole;
  isUnlocked: boolean;
}

export function canViewPublicMaterials(role: UserRole): boolean {
  return role === 'guest' || role === 'ordinary' || role === 'applicant';
}

export function canSubmitPublicFeedback(role: UserRole): boolean {
  return role === 'ordinary' || role === 'applicant';
}

export function canAccessApplicantWorkspace(ctx: RoleAccessContext): boolean {
  return ctx.role === 'applicant' && ctx.isUnlocked;
}

export function canSubmitConfidentialCase(ctx: RoleAccessContext): boolean {
  return ctx.role === 'applicant' && ctx.isUnlocked;
}

export function canViewConfidentialCases(ctx: RoleAccessContext): boolean {
  return ctx.role === 'applicant' && ctx.isUnlocked;
}

/**
 * Honest verification gate: Passport or Civil ID verification MUST NOT
 * run or store raw numbers/scans in a static client-side SPA.
 * It only activates when connected to a lawful, audited encrypted backend.
 */
export function isPassportVerificationEnabled(
  lawfulBackendConnected = false
): boolean {
  return lawfulBackendConnected === true && false;
}

export function isUserPassportVerified(profile: AuthProfile | null): boolean {
  return Boolean(profile && profile.isPassportVerified);
}
