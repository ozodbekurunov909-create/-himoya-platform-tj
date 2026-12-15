import {validatePinFormat} from './crypto';
import type {RegisteredRole} from '../types/domain';

export type AuthGateStep = 'login' | 'pin' | 'biometric';

export interface AuthStepOneValidationResult {
  valid: boolean;
  errorKey?: 'name' | 'age';
}

export interface AuthStepPinValidationResult {
  valid: boolean;
  errorKey?: 'format' | 'mismatch';
}

export function validateAuthStepOneInput(
  displayName: string,
  ageConfirmed: boolean
): AuthStepOneValidationResult {
  if (displayName.trim().length < 2) {
    return {valid: false, errorKey: 'name'};
  }
  if (!ageConfirmed) {
    return {valid: false, errorKey: 'age'};
  }
  return {valid: true};
}

export function validateAuthStepPinInput(
  pin: string,
  pinConfirm: string
): AuthStepPinValidationResult {
  if (!validatePinFormat(pin)) {
    return {valid: false, errorKey: 'format'};
  }
  if (pin.trim() !== pinConfirm.trim()) {
    return {valid: false, errorKey: 'mismatch'};
  }
  return {valid: true};
}

export function normalizePinDigits(rawValue: string, maxLength = 8): string {
  return rawValue.replace(/\D/g, '').slice(0, maxLength);
}

export function resolvePostPinTarget(
  biometricAvailable: boolean,
  pinSet: boolean
): 'biometric' | 'complete' {
  if (pinSet && biometricAvailable) {
    return 'biometric';
  }
  return 'complete';
}

export function canSkipPinForRole(role: RegisteredRole): boolean {
  return role === 'ordinary';
}
