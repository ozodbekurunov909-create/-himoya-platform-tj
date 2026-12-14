import assert from 'node:assert/strict';
import test from 'node:test';
import {
  decryptJsonPayload,
  derivePinMaterial,
  encryptJsonPayload,
  generateSaltBase64,
  validatePinFormat,
  verifyPinAndUnlockKey,
} from './crypto';
import {
  canAccessApplicantWorkspace,
  canSubmitConfidentialCase,
  canSubmitPublicFeedback,
  canViewConfidentialCases,
  canViewPublicMaterials,
  isPassportVerificationEnabled,
} from './rbac';
import {ALL_TOPICS} from '../data/topics';
import {QUIZ_QUESTIONS} from '../data/quizQuestions';
import {
  ALL_MAPPED_OFFICIAL_SOURCES,
  getLocalizedOfficialSource,
} from '../data/officialSources';
import type {ConfidentialApplicantCasePayload, LanguageCode} from '../types/domain';

test('PIN validation accepts 4-8 digits and rejects invalid formats', () => {
  assert.equal(validatePinFormat('2026'), true);
  assert.equal(validatePinFormat('12345678'), true);
  assert.equal(validatePinFormat('123'), false);
  assert.equal(validatePinFormat('abcd'), false);
  assert.equal(validatePinFormat('123456789'), false);
});

test('PBKDF2 PIN verifier unlocks AES-GCM key for right PIN and rejects wrong PIN', async () => {
  const salt = generateSaltBase64();
  const {verifierBase64} = await derivePinMaterial('4927', salt);

  const unlockedKey = await verifyPinAndUnlockKey('4927', salt, verifierBase64);
  assert.ok(unlockedKey !== null);

  const wrongKey = await verifyPinAndUnlockKey('0000', salt, verifierBase64);
  assert.equal(wrongKey, null);
});

test('Confidential applicant case encrypts with AES-GCM and decrypts only with derived key', async () => {
  const salt = generateSaltBase64();
  const {aesKey, verifierBase64} = await derivePinMaterial('7391', salt);
  const {aesKey: attackerKey} = await derivePinMaterial('1111', salt);

  const payload: ConfidentialApplicantCasePayload = {
    subject: 'Шартномаи шубҳанок пеш аз сафар',
    region: 'Душанбе',
    incidentType: 'Сохтакории ширкати миёнарав',
    summary: 'Маълумоти махфӣ танҳо барои нигоҳдории рамзгузошта дар дастгоҳ.',
    urgency: 'urgent',
    createdAt: '2026-12-13',
    status: 'local-encrypted-draft',
  };

  const encrypted = await encryptJsonPayload(aesKey, payload);
  assert.equal(encrypted.ciphertextBase64.includes('Душанбе'), false);

  const verifiedKey = await verifyPinAndUnlockKey('7391', salt, verifierBase64);
  assert.ok(verifiedKey);

  const decrypted = await decryptJsonPayload<ConfidentialApplicantCasePayload>(
    verifiedKey,
    encrypted.ivBase64,
    encrypted.ciphertextBase64
  );
  assert.deepEqual(decrypted, payload);

  await assert.rejects(() =>
    decryptJsonPayload<ConfidentialApplicantCasePayload>(
      attackerKey,
      encrypted.ivBase64,
      encrypted.ciphertextBase64
    )
  );
});

test('RBAC prevents ordinary users and guests from accessing confidential applicant reports', () => {
  assert.equal(canViewPublicMaterials('guest'), true);
  assert.equal(canSubmitPublicFeedback('guest'), false);
  assert.equal(canSubmitPublicFeedback('ordinary'), true);
  assert.equal(canSubmitPublicFeedback('applicant'), true);

  // Ordinary users must NEVER access or view applicant confidential workspace or records
  assert.equal(
    canAccessApplicantWorkspace({role: 'ordinary', isUnlocked: true}),
    false
  );
  assert.equal(
    canSubmitConfidentialCase({role: 'ordinary', isUnlocked: true}),
    false
  );
  assert.equal(
    canViewConfidentialCases({role: 'ordinary', isUnlocked: true}),
    false
  );

  // Locked applicant cannot view decrypted records until PIN unlock
  assert.equal(
    canViewConfidentialCases({role: 'applicant', isUnlocked: false}),
    false
  );

  // Unlocked applicant has confidential workspace permissions
  assert.equal(
    canAccessApplicantWorkspace({role: 'applicant', isUnlocked: true}),
    true
  );
  assert.equal(
    canSubmitConfidentialCase({role: 'applicant', isUnlocked: true}),
    true
  );
  assert.equal(
    canViewConfidentialCases({role: 'applicant', isUnlocked: true}),
    true
  );

  // Passport/ID collection remains strictly gated off in static client builds
  assert.equal(isPassportVerificationEnabled(false), false);
});

test('All topic and quiz officialSource citations resolve cleanly across tg, ru, uz, en', () => {
  const langs: LanguageCode[] = ['tg', 'ru', 'uz', 'en'];
  const allSources = new Set<string>([
    ...ALL_TOPICS.map((t) => t.officialSource),
    ...QUIZ_QUESTIONS.map((q) => q.officialSource),
  ]);

  for (const src of allSources) {
    assert.ok(
      Object.prototype.hasOwnProperty.call(ALL_MAPPED_OFFICIAL_SOURCES, src),
      `Missing officialSource localization mapping for: ${src}`
    );
    for (const lang of langs) {
      const translated = getLocalizedOfficialSource(src, lang);
      assert.ok(translated.trim().length > 8);
    }
  }
});
