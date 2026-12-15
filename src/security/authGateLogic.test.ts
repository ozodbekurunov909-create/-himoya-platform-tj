import assert from 'node:assert/strict';
import test from 'node:test';
import {
  canSkipPinForRole,
  normalizePinDigits,
  resolvePostPinTarget,
  validateAuthStepOneInput,
  validateAuthStepPinInput,
} from './authGateLogic';

test('AuthGate step 1 enforces alias length and 16+ age confirmation', () => {
  assert.deepEqual(validateAuthStepOneInput(' ', true), {
    valid: false,
    errorKey: 'name',
  });
  assert.deepEqual(validateAuthStepOneInput('Амир', false), {
    valid: false,
    errorKey: 'age',
  });
  assert.deepEqual(validateAuthStepOneInput('Шаҳрванд', true), {
    valid: true,
  });
});

test('AuthGate PIN normalization and validation enforce 4-8 numeric digits and match', () => {
  assert.equal(normalizePinDigits('ab12-34cd56789'), '12345678');

  assert.deepEqual(validateAuthStepPinInput('123', '123'), {
    valid: false,
    errorKey: 'format',
  });
  assert.deepEqual(validateAuthStepPinInput('2026', '2027'), {
    valid: false,
    errorKey: 'mismatch',
  });
  assert.deepEqual(validateAuthStepPinInput('4829', '4829'), {
    valid: true,
  });
});

test('AuthGate routes to biometric step only when PIN is set and platform WebAuthn is available', () => {
  assert.equal(resolvePostPinTarget(true, true), 'biometric');
  assert.equal(resolvePostPinTarget(false, true), 'complete');
  assert.equal(resolvePostPinTarget(true, false), 'complete');
});

test('Only ordinary users may skip PIN setup; applicants strictly require PBKDF2 PIN', () => {
  assert.equal(canSkipPinForRole('ordinary'), true);
  assert.equal(canSkipPinForRole('applicant'), false);
});
