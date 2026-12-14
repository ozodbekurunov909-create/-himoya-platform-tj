import React, {useState} from 'react';
import {Footer} from './components/layout/Footer';
import {Header} from './components/layout/Header';
import {MobileNav} from './components/layout/MobileNav';
import {PwaStatusBar} from './components/pwa/PwaStatusBar';
import {LockOverlay} from './components/security/LockOverlay';
import {ConfirmModal} from './components/ui/ConfirmModal';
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
import type {RouteId} from './types/domain';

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
          />
        )}

        {route === 'awareness' && (
          <AwarenessModule
            language={preferences.language}
            selectedTopicId={topicId}
            activeRole={security.activeRole}
            feedbackItems={security.feedbackList}
            onSubmitFeedback={security.submitFeedback}
            onSelectTopicId={(id) => navigate('awareness', id)}
            onChangeLanguage={setLanguage}
            onNavigate={handleNavigate}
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
          />
        )}

        {route === 'sos' && (
          <SosModule
            language={preferences.language}
            activeRole={security.activeRole}
            onNavigate={handleNavigate}
            onOpenSosModal={() => setSosModalOpen(true)}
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

      <LockOverlay
        isOpen={Boolean(security.profile?.hasPin && security.isLocked)}
        language={preferences.language}
        displayName={security.profile?.displayName ?? ''}
        biometricEnabled={Boolean(security.profile?.biometricEnabled)}
        onUnlockWithPin={security.unlockWithPin}
        onVerifyBiometrics={security.verifyBiometricsPrompt}
        onWipeAndSignOut={security.wipeAllLocalData}
      />
    </div>
  );
}
