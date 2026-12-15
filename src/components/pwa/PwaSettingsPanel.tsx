import React, {useEffect, useState} from 'react';
import {
  Bell,
  CheckCircle2,
  Download,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Wifi,
  WifiOff,
} from 'lucide-react';
import type {PwaState} from '../../hooks/usePwa';
import {PWA_TRANSLATIONS} from '../../i18n/pwaTranslations';
import {
  getDeviceNotificationPermissionState,
  getNotificationPermissionState,
  initHimoyaNotifications,
  sendInstantNotification,
  type NotificationStatusState,
} from '../../utils/notifications';
import type {LanguageCode} from '../../types/domain';

interface PwaSettingsPanelProps {
  language: LanguageCode;
  pwa: PwaState;
}

export const PwaSettingsPanel: React.FC<PwaSettingsPanelProps> = ({
  language,
  pwa,
}) => {
  const copy = PWA_TRANSLATIONS[language];
  const [notifStatus, setNotifStatus] = useState<NotificationStatusState>(
    getNotificationPermissionState
  );
  const [notifFeedback, setNotifFeedback] = useState<'sent' | 'blocked' | null>(
    null
  );

  useEffect(() => {
    let active = true;
    void getDeviceNotificationPermissionState().then((state) => {
      if (active) setNotifStatus(state);
    });
    return () => {
      active = false;
    };
  }, []);

  const notifStatusLabel =
    notifStatus === 'granted'
      ? copy.notifications.statusGranted
      : notifStatus === 'denied'
        ? copy.notifications.statusDenied
        : notifStatus === 'default'
          ? copy.notifications.statusDefault
          : copy.notifications.statusUnsupported;

  const handleEnableAndTestNotifications = async () => {
    setNotifFeedback(null);
    const ok = await initHimoyaNotifications({
      requestPermission: true,
      language,
    });
    const latestStatus = await getDeviceNotificationPermissionState();
    setNotifStatus(latestStatus);
    if (ok) {
      const dispatched = await sendInstantNotification(
        copy.notifications.testTitle,
        copy.notifications.testBody,
        {tag: 'himoya-test-notification'}
      );
      setNotifFeedback(dispatched ? 'sent' : 'blocked');
    } else {
      setNotifFeedback('blocked');
    }
  };

  return (
    <section
      aria-labelledby="pwa-settings-heading"
      className="rounded-2xl border border-[#B8903E]/45 bg-white p-6 shadow-sm dark:border-[#D4AE5C]/40 dark:bg-[#0C261D]"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0B3B2B]/20 bg-[#EFF5F2] text-[#0B3B2B] dark:border-[#245644] dark:bg-[#103227] dark:text-[#D4AE5C]">
            <Smartphone className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="max-w-2xl">
            <h2
              id="pwa-settings-heading"
              className="font-editorial text-xl font-bold text-[#0B3B2B] dark:text-white"
            >
              {copy.cardTitle}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#3C5249] sm:text-sm dark:text-[#B5CBC2]">
              {copy.cardSubtitle}
            </p>
          </div>
        </div>

        {/* Live Online / Offline Status Pill */}
        <div
          role="status"
          aria-live="polite"
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold ${
            pwa.isOnline
              ? 'border-[#0B3B2B]/30 bg-[#EFF6F3] text-[#0B3B2B] dark:border-[#2E6B55] dark:bg-[#103528] dark:text-[#AEE6CF]'
              : 'border-[#8C161D]/40 bg-[#8C161D]/10 text-[#8C161D] dark:border-[#C94B56]/45 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]'
          }`}
        >
          {pwa.isOnline ? (
            <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>
            {copy.connectionLabel}:{' '}
            {pwa.isOnline ? copy.onlineLabel : copy.offlineLabel}
          </span>
        </div>
      </div>

      {/* Offline Cache & Update Status Row */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCE7E2] bg-[#F7F9FA] p-4 dark:border-[#1B4234] dark:bg-[#082017]">
        <div className="flex items-center gap-2.5 text-xs font-medium text-[#11241D] dark:text-[#EDF4F1]">
          <CheckCircle2
            className={`h-4 w-4 shrink-0 ${
              pwa.offlineReady || pwa.swRegistered
                ? 'text-[#0B3B2B] dark:text-[#D4AE5C]'
                : 'text-[#6A7F76]'
            }`}
            aria-hidden="true"
          />
          <span>
            {pwa.offlineReady || pwa.swRegistered
              ? copy.cacheReadyLabel
              : copy.cachePendingLabel}
          </span>
        </div>

        {pwa.needRefresh && (
          <button
            type="button"
            onClick={() => void pwa.applySafeUpdate()}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#0B3B2B] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.updateNowButton}</span>
          </button>
        )}
      </div>

      {/* Installation Availability & Honest Guidance */}
      <div className="mt-5 rounded-xl border border-[#DCE7E2] bg-[#FBFBF9] p-5 dark:border-[#1B4234] dark:bg-[#082017]">
        <p className="text-xs font-bold tracking-wider text-[#9A742B] uppercase dark:text-[#D4AE5C]">
          {copy.installStatusLabel}
        </p>

        {pwa.availability === 'installed' && (
          <div className="mt-2 space-y-1.5">
            <p className="inline-flex items-center gap-2 text-sm font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.installedBadge}</span>
            </p>
            <p className="text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
              {copy.installedDesc}
            </p>
          </div>
        )}

        {pwa.availability === 'prompt-available' && (
          <div className="mt-2.5 space-y-3">
            <p className="text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
              {copy.installReadyDesc}
            </p>
            <div>
              <button
                type="button"
                onClick={() => void pwa.promptInstall()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0B3B2B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{copy.installButton}</span>
              </button>
            </div>
          </div>
        )}

        {(pwa.availability === 'chrome-manual' ||
          pwa.availability === 'ios-manual') && (
          <div className="mt-2 space-y-3">
            <p className="text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
              {pwa.installOutcome === 'dismissed'
                ? copy.dismissedNotice
                : copy.installUnavailableNotice}
            </p>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[#DCE7E2] bg-white p-4 dark:border-[#1B4234] dark:bg-[#0C261D]">
                <h3 className="text-xs font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
                  {copy.chromeStepsTitle}
                </h3>
                <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
                  {copy.chromeSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="rounded-xl border border-[#DCE7E2] bg-white p-4 dark:border-[#1B4234] dark:bg-[#0C261D]">
                <h3 className="text-xs font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
                  {copy.iosStepsTitle}
                </h3>
                <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
                  {copy.iosSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Honest Offline Scope & Cache Privacy Guarantee */}
      <div className="mt-5 space-y-3">
        <h3 className="text-xs font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
          {copy.offlineScopeTitle}
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#DCE7E2] bg-[#F7F9FA] p-4 dark:border-[#1B4234] dark:bg-[#082017]">
            <p className="text-xs font-bold text-[#0B3B2B] dark:text-[#AEE6CF]">
              {copy.offlineWorksLabel}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
              {copy.offlineWorksList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#8C161D]/25 bg-[#8C161D]/5 p-4 dark:border-[#C94B56]/35 dark:bg-[#7F1D24]/15">
            <p className="text-xs font-bold text-[#8C161D] dark:text-[#F5B4BA]">
              {copy.offlineRequiresNetLabel}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#3C5249] dark:text-[#DFC5C8]">
              {copy.offlineRequiresNetList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-xl border border-[#B8903E]/40 bg-[#FFFDF5] p-3.5 text-xs leading-relaxed text-[#3C5249] dark:border-[#D4AE5C]/35 dark:bg-[#13291E] dark:text-[#CBE0D7]">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6A23] dark:text-[#D4AE5C]"
            aria-hidden="true"
          />
          <span>{copy.privacyCacheGuarantee}</span>
        </div>
      </div>

      {/* Official Safety Alerts & Notifications */}
      <div className="mt-5 rounded-xl border border-[#DCE7E2] bg-[#F8FAFB] p-5 dark:border-[#1B4234] dark:bg-[#082017]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-2xl">
            <h3 className="flex items-center gap-2 text-xs font-bold text-[#0B3B2B] sm:text-sm dark:text-[#D4AE5C]">
              <Bell className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.notifications.sectionTitle}</span>
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
              {copy.notifications.sectionDesc}
            </p>
          </div>

          <span
            className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${
              notifStatus === 'granted'
                ? 'border-[#0B3B2B]/30 bg-[#EFF6F3] text-[#0B3B2B] dark:border-[#2E6B55] dark:bg-[#103528] dark:text-[#AEE6CF]'
                : notifStatus === 'denied'
                  ? 'border-[#8C161D]/30 bg-[#8C161D]/10 text-[#8C161D] dark:border-[#C94B56]/40 dark:text-[#F5B4BA]'
                  : 'border-[#C7D8D1] bg-white text-[#5C736A] dark:border-[#245644] dark:bg-[#0C261D] dark:text-[#9DBCB0]'
            }`}
          >
            {notifStatusLabel}
          </span>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center gap-3 border-t border-[#E3ECE8] pt-3.5 dark:border-[#1B4234]">
          <button
            type="button"
            onClick={() => void handleEnableAndTestNotifications()}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#0B3B2B] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
          >
            <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.notifications.buttonLabel}</span>
          </button>

          {notifFeedback === 'sent' && (
            <p
              role="status"
              className="text-xs font-semibold text-[#0B3B2B] dark:text-[#AEE6CF]"
            >
              {copy.notifications.sentFeedback}
            </p>
          )}
          {notifFeedback === 'blocked' && (
            <p
              role="status"
              className="text-xs font-medium text-[#8C161D] dark:text-[#F5B4BA]"
            >
              {copy.notifications.blockedFeedback}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
