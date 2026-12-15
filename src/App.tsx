import React, {useEffect, useRef, useState} from 'react';
import {Footer} from './components/layout/Footer';
import {Header} from './components/layout/Header';
import {MobileNav} from './components/layout/MobileNav';
import {FloatingPublishFab} from './components/media/FloatingPublishFab';
import {PublishFlowModal} from './components/media/PublishFlowModal';
import {type MediaRecord} from './components/media/PublishSection';
import {PwaStatusBar} from './components/pwa/PwaStatusBar';
import {AuthGate} from './components/security/AuthGate';
import {LockOverlay} from './components/security/LockOverlay';
import {OnlineGuard} from './components/security/OnlineGuard';
import {ConfirmModal} from './components/ui/ConfirmModal';
import {
  isFirebaseConfigured,
  publishMediaBulletinToFirestore,
  subscribeSharedMediaBulletins,
} from './config/firebase';
import {OFFICIAL_MEDIA_BULLETINS} from './data/mediaBulletins';
import {useHashRoute} from './hooks/useHashRoute';
import {usePwa} from './hooks/usePwa';
import {useSecuritySession} from './hooks/useSecuritySession';
import {useSettings} from './hooks/useSettings';
import {UI_TRANSLATIONS} from './i18n/translations';
import {AwarenessModule} from './modules/AwarenessModule';
import {HomeView} from './modules/HomeView';
import {LegalModule} from './modules/LegalModule';
import {QuizModule} from './modules/QuizModule';
import {SettingsModule} from './modules/SettingsModule';
import {SosModule} from './modules/SosModule';
import {
  checkDeviceStoragePermission,
  hasStoredStoragePermission,
  requestDeviceStoragePermission,
  type AttachmentMetadata,
} from './utils/devicePermissions';
import {
  getPublishNotificationCopy,
  initHimoyaNotifications,
  sendInstantNotification,
} from './utils/notifications';
import type {RegisteredRole, RouteId} from './types/domain';

const MEDIA_STORAGE_KEY = 'himoya_media_records_v1';

function loadInitialMediaRecords(): MediaRecord[] {
  if (typeof window === 'undefined') {
    return [...OFFICIAL_MEDIA_BULLETINS];
  }
  try {
    const raw = window.localStorage.getItem(MEDIA_STORAGE_KEY);
    if (!raw) return [...OFFICIAL_MEDIA_BULLETINS];
    const parsed = JSON.parse(raw) as MediaRecord[];
    if (!Array.isArray(parsed)) return [...OFFICIAL_MEDIA_BULLETINS];
    const existingIds = new Set(OFFICIAL_MEDIA_BULLETINS.map((m) => m.id));
    const customRecords = parsed.filter(
      (item) => item && typeof item.id === 'string' && !existingIds.has(item.id)
    );
    return [...customRecords, ...OFFICIAL_MEDIA_BULLETINS];
  } catch {
    return [...OFFICIAL_MEDIA_BULLETINS];
  }
}

export default function App() {
  const {route, topicId, navigate} = useHashRoute();
  const {
    preferences,
    setTheme,
    toggleTheme,
    setFontScale,
    setLanguage,
    resetPreferences,
  } = useSettings();

  const security = useSecuritySession();
  const pwa = usePwa();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sosModalOpen, setSosModalOpen] = useState(false);
  const [authGateOpen, setAuthGateOpen] = useState(false);
  const [publishFlowOpen, setPublishFlowOpen] = useState(false);
  const [storageGranted, setStorageGranted] = useState<boolean>(
    hasStoredStoragePermission
  );
  const [authGateInitialRole, setAuthGateInitialRole] =
    useState<RegisteredRole>('ordinary');
  const [mediaRecords, setMediaRecords] = useState<MediaRecord[]>(
    loadInitialMediaRecords
  );
  const wasAuthenticatedRef = useRef(false);
  const knownBulletinIdsRef = useRef<Set<string>>(
    new Set(loadInitialMediaRecords().map((item) => item.id))
  );
  const remoteSnapshotReadyRef = useRef(false);
  const languageRef = useRef(preferences.language);
  languageRef.current = preferences.language;

  useEffect(() => {
    void checkDeviceStoragePermission().then((granted) => {
      if (granted) setStorageGranted(true);
    });
  }, []);

  useEffect(() => {
    const isAuthenticated = Boolean(security.profile);
    if (!isAuthenticated) {
      wasAuthenticatedRef.current = false;
      return;
    }

    const firstAuthTransition = !wasAuthenticatedRef.current;
    wasAuthenticatedRef.current = true;
    void initHimoyaNotifications({
      requestPermission: firstAuthTransition,
      language: preferences.language,
    });
  }, [security.profile, preferences.language]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleStorageSync = (event: StorageEvent) => {
      if (event.key === MEDIA_STORAGE_KEY) {
        setMediaRecords(loadInitialMediaRecords());
      }
    };
    window.addEventListener('storage', handleStorageSync);
    return () => window.removeEventListener('storage', handleStorageSync);
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const unsubscribe = subscribeSharedMediaBulletins(
      (remoteRecords) => {
        setMediaRecords((prev) => {
          const mergedMap = new Map<string, MediaRecord>();
          remoteRecords.forEach((item) => mergedMap.set(item.id, item));
          prev.forEach((item) => {
            if (!mergedMap.has(item.id)) {
              mergedMap.set(item.id, item);
            }
          });
          return Array.from(mergedMap.values());
        });

        if (!remoteSnapshotReadyRef.current) {
          remoteSnapshotReadyRef.current = true;
          remoteRecords.forEach((item) => knownBulletinIdsRef.current.add(item.id));
          return;
        }

        const activeLang = languageRef.current;
        for (const item of remoteRecords) {
          if (!knownBulletinIdsRef.current.has(item.id)) {
            knownBulletinIdsRef.current.add(item.id);
            const notif = getPublishNotificationCopy(
              activeLang,
              item.title[activeLang],
              item.location[activeLang]
            );
            void sendInstantNotification(notif.title, notif.body, {
              tag: `himoya-remote-${item.id}`,
            });
          }
        }
      },
      () => {
        // Offline or network error handled silently; local cache stays active
      }
    );

    return () => unsubscribe();
  }, []);

  const persistCustomRecords = (recordsToSave: MediaRecord[]) => {
    const officialIds = new Set(OFFICIAL_MEDIA_BULLETINS.map((m) => m.id));
    const customOnly = recordsToSave
      .filter((item) => !officialIds.has(item.id))
      .map((item) =>
        item.attachmentPreviewUrl?.startsWith('blob:')
          ? {...item, attachmentPreviewUrl: undefined}
          : item
      );
    try {
      window.localStorage.setItem(MEDIA_STORAGE_KEY, JSON.stringify(customOnly));
    } catch {
      try {
        const compactOnly = customOnly.map((item) => ({
          ...item,
          attachmentPreviewUrl: undefined,
        }));
        window.localStorage.setItem(
          MEDIA_STORAGE_KEY,
          JSON.stringify(compactOnly)
        );
      } catch {
        // Ignore storage quota error cleanly
      }
    }
  };

  const handlePublish = (
    newRecord: MediaRecord,
    attachment?: AttachmentMetadata
  ) => {
    knownBulletinIdsRef.current.add(newRecord.id);
    setMediaRecords((prev) => {
      const updated = [newRecord, ...prev.filter((item) => item.id !== newRecord.id)];
      persistCustomRecords(updated);
      return updated;
    });

    void publishMediaBulletinToFirestore(newRecord, attachment).catch(() => {
      // Local record already persisted; Firestore sync happens when Firebase Auth is linked
    });

    const notif = getPublishNotificationCopy(
      preferences.language,
      newRecord.title[preferences.language],
      newRecord.location[preferences.language]
    );
    void sendInstantNotification(notif.title, notif.body, {
      tag: `himoya-media-${newRecord.id}`,
    });

    setMobileMenuOpen(false);
    navigate('awareness', null);
  };

  const handleOpenPublishFlow = () => {
    setMobileMenuOpen(false);
    void checkDeviceStoragePermission().then((granted) => {
      if (granted) setStorageGranted(true);
    });
    setPublishFlowOpen(true);
  };

  const handleRequestStoragePermission = async (): Promise<boolean> => {
    const granted = await requestDeviceStoragePermission();
    setStorageGranted(granted);
    return granted;
  };

  const openAuthGate = (preferredRole: RegisteredRole = 'ordinary') => {
    setMobileMenuOpen(false);
    setAuthGateInitialRole(preferredRole);
    setAuthGateOpen(true);
  };

  const ui = UI_TRANSLATIONS[preferences.language];

  const handleToggleFontScale = () => {
    setFontScale(preferences.fontScale === 'standard' ? 'large' : 'standard');
  };

  const handleNavigate = (nextRoute: RouteId) => {
    setMobileMenuOpen(false);
    navigate(nextRoute, null);
  };

  const handleOpenTopic = (
    nextTopicId: number,
    targetRoute: 'awareness' | 'legal' = 'awareness'
  ) => {
    setMobileMenuOpen(false);
    navigate(targetRoute, nextTopicId);
  };

  return (
    <OnlineGuard language={preferences.language}>
      <div className="flex min-h-screen flex-col bg-[#F7F8F4] text-[#11241D] dark:bg-[#061A13] dark:text-[#EDF4F1]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[#0B3B2B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {ui.skipToContent}
      </a>

      <Header
        activeRoute={route}
        language={preferences.language}
        hasPinLock={Boolean(security.profile?.hasPin && !security.isLocked)}
        onLockNow={security.lockNow}
        onOpenPublishFlow={handleOpenPublishFlow}
        onNavigate={handleNavigate}
        onSetLanguage={setLanguage}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
      />

      <MobileNav
        isOpen={mobileMenuOpen}
        activeRoute={route}
        theme={preferences.theme}
        language={preferences.language}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
        onToggleTheme={toggleTheme}
        onSetLanguage={setLanguage}
      />

      <PwaStatusBar
        language={preferences.language}
        isOnline={pwa.isOnline}
        needRefresh={pwa.needRefresh}
        onApplySafeUpdate={pwa.applySafeUpdate}
        onDismissUpdate={pwa.dismissUpdateNotice}
      />

      <main id="main-content" className="flex-1">
        {route === 'home' && (
          <HomeView
            language={preferences.language}
            activeRole={security.activeRole}
            displayName={security.profile?.displayName}
            onNavigate={handleNavigate}
            onOpenTopic={handleOpenTopic}
            onOpenSosModal={() => setSosModalOpen(true)}
            onOpenAuthGate={() => openAuthGate('ordinary')}
          />
        )}

        {route === 'awareness' && (
          <AwarenessModule
            language={preferences.language}
            selectedTopicId={topicId}
            activeRole={security.activeRole}
            feedbackItems={security.feedbackList}
            mediaRecords={mediaRecords}
            onPublishMedia={handlePublish}
            onSubmitFeedback={security.submitFeedback}
            onSelectTopicId={(id) => navigate('awareness', id)}
            onChangeLanguage={setLanguage}
            onNavigate={handleNavigate}
            onOpenAuthGate={() => openAuthGate('ordinary')}
          />
        )}

        {route === 'legal' && (
          <LegalModule
            language={preferences.language}
            selectedTopicId={topicId}
            activeRole={security.activeRole}
            feedbackItems={security.feedbackList}
            onSubmitFeedback={security.submitFeedback}
            onSelectTopicId={(id) => navigate('legal', id)}
            onChangeLanguage={setLanguage}
            onNavigate={handleNavigate}
            onOpenAuthGate={() => openAuthGate('ordinary')}
          />
        )}

        {route === 'sos' && (
          <SosModule
            language={preferences.language}
            activeRole={security.activeRole}
            onNavigate={handleNavigate}
            onOpenSosModal={() => setSosModalOpen(true)}
            onOpenAuthGate={() => openAuthGate('applicant')}
          />
        )}

        {route === 'quiz' && (
          <QuizModule
            language={preferences.language}
            onNavigate={handleNavigate}
            onOpenTopic={(id) => handleOpenTopic(id, 'awareness')}
          />
        )}

        {route === 'settings' && (
          <SettingsModule
            preferences={preferences}
            pwa={pwa}
            profile={security.profile}
            activeRole={security.activeRole}
            isUnlocked={security.isUnlocked}
            biometricSupported={security.biometricSupported}
            decryptedCases={security.decryptedCases}
            onRegisterOrdinary={security.registerOrdinaryUser}
            onRegisterApplicant={security.registerApplicantUser}
            onLockNow={security.lockNow}
            onEnrollBiometrics={security.enrollBiometrics}
            onUpdateAutoLock={security.updateAutoLockMinutes}
            onSubmitConfidentialCase={security.submitConfidentialCase}
            onSignOut={security.signOutSessionOnly}
            onWipeAll={security.wipeAllLocalData}
            onOpenPassportVerify={handleOpenPublishFlow}
            onNavigate={handleNavigate}
            onSetTheme={setTheme}
            onSetFontScale={setFontScale}
            onSetLanguage={setLanguage}
            onResetPreferences={resetPreferences}
          />
        )}
      </main>

      <Footer
        theme={preferences.theme}
        fontScale={preferences.fontScale}
        language={preferences.language}
        onNavigate={handleNavigate}
        onToggleTheme={toggleTheme}
        onToggleFontScale={handleToggleFontScale}
        onSetLanguage={setLanguage}
      />

      <ConfirmModal
        isOpen={sosModalOpen}
        language={preferences.language}
        onClose={() => setSosModalOpen(false)}
        onNavigate={handleNavigate}
      />

      <AuthGate
        isOpen={authGateOpen}
        language={preferences.language}
        initialRole={authGateInitialRole}
        biometricSupported={security.biometricSupported}
        onClose={() => setAuthGateOpen(false)}
        onRegisterOrdinary={security.registerOrdinaryUser}
        onRegisterApplicant={security.registerApplicantUser}
        onEnrollBiometrics={security.enrollBiometrics}
      />

      <LockOverlay
        isOpen={Boolean(security.profile?.hasPin && security.isLocked)}
        language={preferences.language}
        displayName={security.profile?.displayName ?? ''}
        biometricEnabled={Boolean(security.profile?.biometricEnabled)}
        onUnlockWithPin={security.unlockWithPin}
        onVerifyBiometrics={security.verifyBiometricsPrompt}
        onWipeAndSignOut={security.wipeAllLocalData}
      />

      <FloatingPublishFab
        language={preferences.language}
        isVerified={security.isPassportVerified}
        onClick={handleOpenPublishFlow}
      />

      <PublishFlowModal
        isOpen={publishFlowOpen}
        language={preferences.language}
        activeRole={security.activeRole}
        profile={security.profile}
        isPassportVerified={security.isPassportVerified}
        storageGranted={storageGranted}
        onClose={() => setPublishFlowOpen(false)}
        onVerifyPassport={security.verifyPassport}
        onRequestStoragePermission={handleRequestStoragePermission}
        onPublish={handlePublish}
      />
      </div>
    </OnlineGuard>
  );
}
