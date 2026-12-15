export type LanguageCode = 'tg' | 'ru' | 'uz' | 'en';

export type RouteId =
  | 'home'
  | 'awareness'
  | 'legal'
  | 'sos'
  | 'quiz'
  | 'settings';

export type ActiveModuleId = 'awareness' | 'legal' | 'sos' | 'quiz' | 'settings';

export interface ParsedHashRoute {
  route: RouteId;
  topicId: number | null;
}

export type ModuleSlotStatus = 'active' | 'reserved';

export interface ActiveModuleDefinition {
  slotIndex: 1 | 2 | 3 | 4 | 5;
  id: ActiveModuleId;
  status: 'active';
  title: string;
  navLabel: string;
  shortDescription: string;
  hashPath: `#/${ActiveModuleId}`;
  accentTone: 'navy' | 'gold' | 'red';
  phase3Scope: string[];
}

export interface ReservedModuleSlot {
  slotIndex: 6 | 7;
  status: 'reserved';
}

export type ModuleRegistryEntry = ActiveModuleDefinition | ReservedModuleSlot;

export interface OfficialCitation {
  sourceName: string;
  documentTitle: string;
  effectiveDate: string;
  verificationState: 'official-reference' | 'pending-full-text';
}

export interface LegalHighlight {
  id: string;
  title: string;
  articleCode: string;
  summary: string;
  citation: OfficialCitation;
}

export interface PreventionPillar {
  id: string;
  indexLabel: string;
  title: string;
  summary: string;
  guidancePoint: string;
  citation: OfficialCitation;
}

export interface EmergencyContactSlot {
  id: string;
  institution: string;
  roleDescription: string;
  phoneDisplay: string;
  availability: string;
  isVerifiedNumber: boolean;
}

export type ThemeMode = 'light' | 'dark';
export type FontScale = 'standard' | 'large';

export interface AppPreferences {
  theme: ThemeMode;
  fontScale: FontScale;
  language: LanguageCode;
}

export type TopicSection = 'awareness' | 'legal';

export type TopicInfographicTheme =
  | 'shield'
  | 'digital'
  | 'contract'
  | 'migration'
  | 'justice'
  | 'shelter'
  | 'family';

export interface LocalizedTopicCopy {
  title: string;
  summary: string;
  paragraphs: string[];
  warningSigns: string[];
  practicalTips: string[];
  videoDuration: string;
  videoChapters: string[];
}

export interface EducationalTopic {
  id: number;
  slug: string;
  sections: TopicSection[];
  categoryLabel: Record<LanguageCode, string>;
  publishedDate: string;
  officialSource: string;
  infographicTheme: TopicInfographicTheme;
  translations: Record<LanguageCode, LocalizedTopicCopy>;
}

export interface QuizOption {
  id: string;
  text: Record<LanguageCode, string>;
}

export interface QuizQuestion {
  id: string;
  topicId: number;
  category: Record<LanguageCode, string>;
  prompt: Record<LanguageCode, string>;
  options: QuizOption[];
  correctOptionId: string;
  explanation: Record<LanguageCode, string>;
  officialSource: string;
}

export type UserRole = 'guest' | 'ordinary' | 'applicant';
export type RegisteredRole = 'ordinary' | 'applicant';
export type AutoLockMinutes = 1 | 3 | 5;

export interface AuthProfile {
  role: RegisteredRole;
  displayName: string;
  ageConfirmed: boolean;
  contactHint?: string;
  registeredAt: string;
  hasPin: boolean;
  pinSalt?: string;
  pinVerifier?: string;
  biometricEnabled: boolean;
  biometricCredentialId?: string;
  autoLockMinutes: AutoLockMinutes;
  isPassportVerified?: boolean;
  passportFullName?: string;
  passportMasked?: string;
  passportDigest?: string;
  passportVerifiedAt?: string;
}

export interface PublicFeedbackItem {
  id: string;
  topicId: number;
  authorName: string;
  role: RegisteredRole;
  message: string;
  createdAt: string;
  language: LanguageCode;
}

export interface ConfidentialApplicantCasePayload {
  subject: string;
  region: string;
  incidentType: string;
  summary: string;
  urgency: 'standard' | 'urgent';
  createdAt: string;
  status: 'local-encrypted-draft' | 'awaiting-lawful-channel';
}

export interface EncryptedApplicantCaseRecord {
  id: string;
  createdAt: string;
  ivBase64: string;
  ciphertextBase64: string;
}

export type DecryptedApplicantCaseItem = ConfidentialApplicantCasePayload & {
  id: string;
};

