import {initializeApp, getApps, type FirebaseApp} from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  type Auth,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDocFromServer,
  getFirestore,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Firestore,
  type Timestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseAppletConfig from '../../firebase-applet-config.json';
import type {MediaRecord} from '../components/media/PublishSection';
import type {LanguageCode} from '../types/domain';

/**
 * Optional manual override: paste your own Firebase project keys here if
 * deploying outside AI Studio without `firebase-applet-config.json`.
 * Leave empty strings to use the provisioned `firebase-applet-config.json`.
 */
export const MANUAL_FIREBASE_CONFIG = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
  firestoreDatabaseId: '',
};

export const FIREBASE_VAPID_KEY = '';

const resolvedConfig = MANUAL_FIREBASE_CONFIG.apiKey
  ? MANUAL_FIREBASE_CONFIG
  : firebaseAppletConfig;

export const isFirebaseConfigured = Boolean(
  resolvedConfig.apiKey &&
    resolvedConfig.projectId &&
    resolvedConfig.appId
);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

let firebaseApp: FirebaseApp | null = null;
let firebaseAuth: Auth | null = null;
let firestoreDb: Firestore | null = null;

if (isFirebaseConfigured) {
  firebaseApp =
    getApps().length > 0 ? getApps()[0] : initializeApp(resolvedConfig);
  firebaseAuth = getAuth(firebaseApp);
  firestoreDb = resolvedConfig.firestoreDatabaseId
    ? getFirestore(firebaseApp, resolvedConfig.firestoreDatabaseId)
    : getFirestore(firebaseApp);
}

export const app = firebaseApp;
export const auth = firebaseAuth;
export const db = firestoreDb;

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const currentUser = auth?.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: currentUser?.uid,
      email: currentUser?.email,
      emailVerified: currentUser?.emailVerified,
      isAnonymous: currentUser?.isAnonymous,
      tenantId: currentUser?.tenantId,
      providerInfo:
        currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) ?? [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  if (!db) return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

if (typeof window !== 'undefined' && isFirebaseConfigured) {
  void testConnection();
}

export async function signInWithGoogleFirebase(): Promise<User | null> {
  if (!auth) return null;
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

export async function signOutFirebase(): Promise<void> {
  if (!auth) return;
  await firebaseSignOut(auth);
}

export async function savePrivatePassportVerification(params: {
  fullName: string;
  passportMasked: string;
  passportDigest: string;
}): Promise<boolean> {
  if (!db || !auth?.currentUser || !auth.currentUser.emailVerified) {
    return false;
  }
  const uid = auth.currentUser.uid;
  const path = `users/${uid}/private/verification`;
  try {
    await setDoc(doc(db, 'users', uid, 'private', 'verification'), {
      ownerUid: uid,
      fullName: params.fullName.trim().slice(0, 120),
      passportMasked: params.passportMasked.trim().slice(0, 24),
      passportDigest: params.passportDigest,
      isPassportVerified: true,
      verifiedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export interface SharedMediaFirestoreDoc {
  id: string;
  authorUid: string;
  publishedAt: string;
  createdAt?: Timestamp | null;
  source: string;
  agencyName: string;
  locationText: string;
  titleText: string;
  descriptionText: string;
  hashtags: string[];
  attachmentName?: string;
  attachmentMime?: string;
  attachmentSize?: number;
  victimPrivacyConfirmed: boolean;
}

export function mapFirestoreDocToMediaRecord(
  docData: SharedMediaFirestoreDoc
): MediaRecord {
  const fileLabel = docData.attachmentName;
  return {
    id: docData.id,
    publishedAt: docData.publishedAt,
    publishedBy: {
      tg: docData.agencyName,
      ru: docData.agencyName,
      uz: docData.agencyName,
      en: docData.agencyName,
    },
    location: {
      tg: docData.locationText,
      ru: docData.locationText,
      uz: docData.locationText,
      en: docData.locationText,
    },
    title: {
      tg: docData.titleText,
      ru: docData.titleText,
      uz: docData.titleText,
      en: docData.titleText,
    },
    description: {
      tg: docData.descriptionText,
      ru: docData.descriptionText,
      uz: docData.descriptionText,
      en: docData.descriptionText,
    },
    fileName: fileLabel
      ? {tg: fileLabel, ru: fileLabel, uz: fileLabel, en: fileLabel}
      : undefined,
    hashtags: docData.hashtags,
    source: docData.source,
  };
}

export function subscribeSharedMediaBulletins(
  onBulletins: (records: MediaRecord[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  if (!db) {
    return () => {};
  }
  const path = 'media_bulletins';
  const bulletinsQuery = query(
    collection(db, path),
    where('victimPrivacyConfirmed', '==', true),
    limit(50)
  );

  return onSnapshot(
    bulletinsQuery,
    (snapshot) => {
      const mapped = snapshot.docs
        .map((snap) => mapFirestoreDocToMediaRecord(snap.data() as SharedMediaFirestoreDoc))
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
      onBulletins(mapped);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  );
}

export async function publishMediaBulletinToFirestore(
  record: MediaRecord,
  attachment?: {name: string; type: string; size: number}
): Promise<{synced: boolean; reason?: string}> {
  if (!db || !auth?.currentUser || !auth.currentUser.emailVerified) {
    return {synced: false, reason: 'auth-not-linked'};
  }

  const uid = auth.currentUser.uid;
  const safeId = record.id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
  const path = `media_bulletins/${safeId}`;

  const payload: Record<string, unknown> = {
    id: safeId,
    authorUid: uid,
    publishedAt: record.publishedAt,
    createdAt: serverTimestamp(),
    source: record.source.slice(0, 240),
    agencyName: record.publishedBy.tg.slice(0, 160),
    locationText: record.location.tg.slice(0, 120),
    titleText: record.title.tg.slice(0, 200),
    descriptionText: record.description.tg.slice(0, 2000),
    hashtags: record.hashtags.slice(0, 6),
    victimPrivacyConfirmed: true,
  };

  if (attachment?.name) {
    payload.attachmentName = attachment.name.slice(0, 180);
    payload.attachmentMime = (attachment.type || 'application/octet-stream').slice(0, 100);
    payload.attachmentSize = Math.max(0, Math.min(26214400, Math.round(attachment.size)));
  }

  try {
    await setDoc(doc(db, 'media_bulletins', safeId), payload);
    return {synced: true};
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function savePushTokenToFirestore(
  token: string,
  platform: 'android' | 'ios' | 'web',
  language: LanguageCode
): Promise<boolean> {
  if (!db || !auth?.currentUser || !auth.currentUser.emailVerified) {
    return false;
  }
  const uid = auth.currentUser.uid;
  const subId = `${uid.slice(0, 40)}_${platform}`;
  const path = `push_subscriptions/${subId}`;
  try {
    await setDoc(doc(db, 'push_subscriptions', subId), {
      ownerUid: uid,
      token: token.slice(0, 512),
      platform,
      language,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
