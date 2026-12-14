import {useCallback, useEffect, useRef, useState} from 'react';
import {registerSW} from 'virtual:pwa-register';
import {
  resolveInstallAvailability,
  type PwaInstallAvailability,
} from '../pwa/pwaLogic';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{outcome: 'accepted' | 'dismissed'; platform: string}>;
}

export interface PwaState {
  isOnline: boolean;
  isInstalled: boolean;
  isInstallable: boolean;
  isIOS: boolean;
  availability: PwaInstallAvailability;
  installOutcome: 'accepted' | 'dismissed' | null;
  offlineReady: boolean;
  needRefresh: boolean;
  swRegistered: boolean;
  promptInstall: () => Promise<boolean>;
  applySafeUpdate: () => Promise<void>;
  dismissUpdateNotice: () => void;
}

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as {standalone?: boolean}).standalone === true
  );
}

function detectIOS(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent.toLowerCase();
  return /iphone|ipad|ipod/.test(ua);
}

export function usePwa(): PwaState {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(detectStandalone);
  const [isIOS] = useState<boolean>(detectIOS);
  const [installOutcome, setInstallOutcome] = useState<
    'accepted' | 'dismissed' | null
  >(null);
  const [offlineReady, setOfflineReady] = useState<boolean>(false);
  const [needRefresh, setNeedRefresh] = useState<boolean>(false);
  const [swRegistered, setSwRegistered] = useState<boolean>(false);

  const updateSwRef = useRef<((reloadPage?: boolean) => Promise<void>) | null>(
    null
  );

  // Track online / offline connectivity
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Track install prompt & standalone display-mode transitions
  useEffect(() => {
    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const handleDisplayChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    };

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
      setInstallOutcome(null);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setInstallOutcome('accepted');
    };

    mediaQuery.addEventListener('change', handleDisplayChange);
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      mediaQuery.removeEventListener('change', handleDisplayChange);
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstallPrompt
      );
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  // Register Service Worker safely with prompt-based update lifecycle
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    let intervalId: number | undefined;

    const updateSW = registerSW({
      immediate: true,
      onNeedRefresh() {
        setNeedRefresh(true);
      },
      onOfflineReady() {
        setOfflineReady(true);
      },
      onRegisteredSW(_swUrl, registration) {
        if (registration) {
          setSwRegistered(true);
          if (registration.active) {
            setOfflineReady(true);
          }
          // Check periodically (hourly) for safe updates when online
          intervalId = window.setInterval(() => {
            if (navigator.onLine) {
              void registration.update();
            }
          }, 60 * 60 * 1000);
        }
      },
      onRegisterError() {
        setSwRegistered(false);
      },
    });

    updateSwRef.current = updateSW;

    return () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, []);

  const promptInstall = useCallback(async (): Promise<boolean> => {
    if (!deferredPrompt) {
      return false;
    }
    await deferredPrompt.prompt();
    const {outcome} = await deferredPrompt.userChoice;
    setInstallOutcome(outcome);
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  }, [deferredPrompt]);

  const applySafeUpdate = useCallback(async (): Promise<void> => {
    if (!updateSwRef.current) return;
    await updateSwRef.current(true);
    setNeedRefresh(false);
  }, []);

  const dismissUpdateNotice = useCallback(() => {
    setNeedRefresh(false);
  }, []);

  const availability = resolveInstallAvailability({
    isInstalled,
    hasDeferredPrompt: Boolean(deferredPrompt),
    isIOS,
  });

  return {
    isOnline,
    isInstalled,
    isInstallable: Boolean(deferredPrompt),
    isIOS,
    availability,
    installOutcome,
    offlineReady,
    needRefresh,
    swRegistered,
    promptInstall,
    applySafeUpdate,
    dismissUpdateNotice,
  };
}
