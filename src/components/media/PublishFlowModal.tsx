import React, {useEffect, useState} from 'react';
import {
  CheckCircle2,
  FolderOpen,
  IdCard,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import {
  auth,
  isFirebaseConfigured,
  savePrivatePassportVerification,
  signInWithGoogleFirebase,
} from '../../config/firebase';
import type {AttachmentMetadata} from '../../utils/devicePermissions';
import type {AuthProfile, LanguageCode, UserRole} from '../../types/domain';
import {PublishSection, type MediaRecord} from './PublishSection';

interface PublishFlowModalProps {
  isOpen: boolean;
  language: LanguageCode;
  activeRole: UserRole;
  profile: AuthProfile | null;
  isPassportVerified: boolean;
  storageGranted: boolean;
  onClose: () => void;
  onVerifyPassport: (
    fullName: string,
    passportSeriesNumber: string
  ) => Promise<{ok: true} | {ok: false; reason: 'name' | 'passport'}>;
  onRequestStoragePermission: () => Promise<boolean>;
  onPublish: (record: MediaRecord, attachment?: AttachmentMetadata) => void;
}

const MODAL_COPY: Record<
  LanguageCode,
  {
    modalTitleVerify: string;
    modalTitleStorage: string;
    modalTitlePublish: string;
    closeLabel: string;
    stepVerify: string;
    stepStorage: string;
    stepPublish: string;
    verifyIntro: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    passportLabel: string;
    passportPlaceholder: string;
    passportHelper: string;
    nameError: string;
    passportError: string;
    verifySubmit: string;
    googleSyncTitle: string;
    googleSyncBody: string;
    googleSyncButton: string;
    googleConnectedPrefix: string;
    googleSyncUnavailable: string;
    storageIntro: string;
    storageDetails: string;
    storageAllowButton: string;
    storageDeniedError: string;
    verifiedBadgePrefix: string;
    storageBadgeText: string;
  }
> = {
  tg: {
    modalTitleVerify: 'Тасдиқи шахсият ва шиноснома барои нашр',
    modalTitleStorage: 'Иҷозати дастрасӣ ба файлҳо ва медиаи дастгоҳ',
    modalTitlePublish: 'Нашри мавод, акс, видео ё ҳуҷҷати расмӣ',
    closeLabel: 'Пӯшидан',
    stepVerify: '1. Шиноснома',
    stepStorage: '2. Дастрасии файл',
    stepPublish: '3. Нашр',
    verifyIntro:
      'Пеш аз нашри мавод ё боргузории файл барои мақомоти ваколатдор, бақайдгирии пурра ва тасдиқи Ному Насаб + Силсила ва рақами шиноснома ҳатмист.',
    fullNameLabel: 'Ном ва насаби пурра (тибқи шиноснома)',
    fullNamePlaceholder: 'Масалан: Каримов Азиз Рустамович',
    passportLabel: 'Силсила ва рақами шиноснома',
    passportPlaceholder: 'Масалан: AB1234567 ё 401234567',
    passportHelper:
      'Маълумоти шиноснома бо SHA-256 рамзбандӣ гардида, барои пешгирии нашри беном ва маълумоти дурӯғ истифода мешавад.',
    nameError: 'Лутфан ном ва насаби пурраро (ақаллан ду калима) дуруст ворид кунед.',
    passportError:
      'Лутфан силсила ва рақами дурусти шиносномаро (7–14 аломат бо рақамҳо) ворид кунед.',
    verifySubmit: 'Тасдиқи шиноснома ва идома додан',
    googleSyncTitle: 'Ҳамоҳангсозии умумии Firebase (ихтиёрӣ)',
    googleSyncBody:
      'Барои пахши мавод дар ҳама дастгоҳҳо тавассути пойгоҳи ягонаи абрӣ метавонед ҳисоби Google-ро пайваст намоед.',
    googleSyncButton: 'Пайвасти ҳисоби Google',
    googleConnectedPrefix: 'Пайваст шуд',
    googleSyncUnavailable:
      'Равзанаи Google дар ин браузер баста шуд ё пайваст нашуд; тасдиқи маҳаллӣ фаъол боқӣ мемонад.',
    storageIntro:
      'Барои интихоби акс, видео, PDF ё ҳуҷҷат аз хотираи дастгоҳ иҷозати расмии хондани файлҳо лозим аст.',
    storageDetails:
      'Барнома танҳо файлеро мехонад, ки шумо худатон интихоб мекунед. Ҳеҷ гуна файли пасзаминаӣ бидуни розигии шумо бор намешавад.',
    storageAllowButton: 'Иҷозати дастрасӣ ба файлҳоро додан',
    storageDeniedError:
      'Иҷозати дастрасӣ ба файлҳо дода нашуд. Лутфан иҷозатро дар дастгоҳ тасдиқ намоед.',
    verifiedBadgePrefix: 'Шиноснома тасдиқ шуд',
    storageBadgeText: 'Дастрасии файлҳо фаъол аст',
  },
  ru: {
    modalTitleVerify: 'Проверка личности и паспорта перед публикацией',
    modalTitleStorage: 'Разрешение доступа к файлам и медиа устройства',
    modalTitlePublish: 'Публикация официального материала или файла',
    closeLabel: 'Закрыть',
    stepVerify: '1. Паспорт',
    stepStorage: '2. Файлы',
    stepPublish: '3. Публикация',
    verifyIntro:
      'Перед загрузкой материалов или файлов необходимо пройти проверку ФИО и серии/номера паспорта для подтверждения ответственности публикации.',
    fullNameLabel: 'Полное ФИО (как в паспорте)',
    fullNamePlaceholder: 'Например: Каримов Азиз Рустамович',
    passportLabel: 'Серия и номер паспорта',
    passportPlaceholder: 'Например: AB1234567 или 401234567',
    passportHelper:
      'Паспортные данные маскируются и хешируются (SHA-256) для предотвращения анонимных вбросов и фейков.',
    nameError: 'Введите полное имя и фамилию (минимум два слова).',
    passportError:
      'Введите корректные серию и номер паспорта (7–14 букв и цифр).',
    verifySubmit: 'Подтвердить паспорт и продолжить',
    googleSyncTitle: 'Облачная синхронизация Firebase (необязательно)',
    googleSyncBody:
      'Для немедленной доставки публикаций на все устройства через общую базу данных привяжите аккаунт Google.',
    googleSyncButton: 'Привязать Google-аккаунт',
    googleConnectedPrefix: 'Подключено',
    googleSyncUnavailable:
      'Окно входа Google было закрыто или заблокировано; локальная проверка продолжит работу.',
    storageIntro:
      'Чтобы выбрать фото, видео, PDF или документ с устройства, предоставьте разрешение на доступ к файлам и хранилищу.',
    storageDetails:
      'Платформа получает доступ исключительно к выбранному вами файлу. Фоновое сканирование устройства не выполняется.',
    storageAllowButton: 'Разрешить доступ к файлам устройства',
    storageDeniedError:
      'Доступ к файлам устройства не получен. Разрешите доступ в настройках устройства.',
    verifiedBadgePrefix: 'Паспорт подтверждён',
    storageBadgeText: 'Доступ к файлам разрешён',
  },
  uz: {
    modalTitleVerify: 'Nashr qilishdan oldin shaxs va pasport tasdig‘i',
    modalTitleStorage: 'Qurilma fayllari va mediasiga ruxsat berish',
    modalTitlePublish: 'Rasmiy ma’lumot, foto, video yoki hujjat joylash',
    closeLabel: 'Yopish',
    stepVerify: '1. Pasport',
    stepStorage: '2. Fayl ruxsati',
    stepPublish: '3. Joylash',
    verifyIntro:
      'Ma’lumot yoki fayl joylashdan oldin to‘liq Ism-Familiya va Pasport seriyasi hamda raqamini tasdiqlash shart.',
    fullNameLabel: 'To‘liq ism va familiya (pasport bo‘yicha)',
    fullNamePlaceholder: 'Masalan: Karimov Aziz Rustamovich',
    passportLabel: 'Pasport seriyasi va raqami',
    passportPlaceholder: 'Masalan: AB1234567 yoki 401234567',
    passportHelper:
      'Pasport ma’lumotlari SHA-256 bilan xeshlanib, anonim va yolg‘on xabarlarning oldini olish uchun himoyalanadi.',
    nameError: 'Iltimos, to‘liq ism va familiyani (kamida ikki so‘z) kiriting.',
    passportError:
      'Iltimos, to‘g‘ri pasport seriyasi va raqamini (7–14 ta harf/raqam) kiriting.',
    verifySubmit: 'Pasportni tasdiqlash va davom etish',
    googleSyncTitle: 'Umumiy Firebase bulutli sinxronizatsiyasi (ixtiyoriy)',
    googleSyncBody:
      'Joylangan ma’lumotlarni barcha qurilmalarda umumiy lentada ulashish uchun Google hisobini ulang.',
    googleSyncButton: 'Google hisobini ulash',
    googleConnectedPrefix: 'Ulangan',
    googleSyncUnavailable:
      'Google oynasi yopildi yoki bloklandi; mahalliy tasdiqlash faol qolmoqda.',
    storageIntro:
      'Qurilma xotirasidan rasm, video, PDF yoki hujjat tanlash uchun fayllarga kirish ruxsatini tasdiqlang.',
    storageDetails:
      'Ilova faqat siz tanlagan faylni o‘qiydi. Qurilmadagi boshqa fayllar tekshirilmaydi.',
    storageAllowButton: 'Fayllarga kirishga ruxsat berish',
    storageDeniedError:
      'Fayllarga ruxsat berilmadi. Iltimos, qurilma sozlamalaridan ruxsat bering.',
    verifiedBadgePrefix: 'Pasport tasdiqlandi',
    storageBadgeText: 'Fayllarga ruxsat faol',
  },
  en: {
    modalTitleVerify: 'Identity & Passport Verification Required',
    modalTitleStorage: 'Device Storage & Media File Permission',
    modalTitlePublish: 'Publish Official Briefing or Attached File',
    closeLabel: 'Close',
    stepVerify: '1. Passport',
    stepStorage: '2. Storage Access',
    stepPublish: '3. Publish',
    verifyIntro:
      'Before publishing a briefing or uploading a file, verify your full legal name and passport series/number to enforce accountability.',
    fullNameLabel: 'Full Legal Name (as on passport)',
    fullNamePlaceholder: 'e.g., Karimov Aziz Rustamovich',
    passportLabel: 'Passport Series & Number',
    passportPlaceholder: 'e.g., AB1234567 or 401234567',
    passportHelper:
      'Passport numbers are masked and SHA-256 hashed to prevent anonymous misinformation.',
    nameError: 'Please enter your full name (at least first and last name).',
    passportError:
      'Please enter a valid passport series and number (7–14 alphanumeric characters).',
    verifySubmit: 'Verify Passport & Continue',
    googleSyncTitle: 'Shared Firebase Cloud Sync (optional)',
    googleSyncBody:
      'Link your Google account to sync verified bulletins across all connected devices in real time.',
    googleSyncButton: 'Link Google Account',
    googleConnectedPrefix: 'Connected',
    googleSyncUnavailable:
      'Google sign-in popup was closed or blocked; local verification remains active.',
    storageIntro:
      'Grant permission to read device storage so you can select an image, video, PDF, or document to attach.',
    storageDetails:
      'Only the specific file you select is accessed for attachment. Background device scanning is never performed.',
    storageAllowButton: 'Allow Device File Access',
    storageDeniedError:
      'Device file permission was denied. Please grant storage access to select files.',
    verifiedBadgePrefix: 'Passport verified',
    storageBadgeText: 'File access granted',
  },
};

export const PublishFlowModal: React.FC<PublishFlowModalProps> = ({
  isOpen,
  language,
  activeRole,
  profile,
  isPassportVerified,
  storageGranted,
  onClose,
  onVerifyPassport,
  onRequestStoragePermission,
  onPublish,
}) => {
  const copy = MODAL_COPY[language];

  const [fullName, setFullName] = useState(
    () => profile?.passportFullName || profile?.displayName || ''
  );
  const [passportNumber, setPassportNumber] = useState('');
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [verifyBusy, setVerifyBusy] = useState(false);

  const [storageError, setStorageError] = useState<string | null>(null);
  const [storageBusy, setStorageBusy] = useState(false);

  const [googleEmail, setGoogleEmail] = useState<string | null>(
    () => auth?.currentUser?.email ?? null
  );
  const [googleHintError, setGoogleHintError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setVerifyError(null);
    setStorageError(null);
    setGoogleHintError(false);
    setGoogleEmail(auth?.currentUser?.email ?? null);
    if (profile?.passportFullName || profile?.displayName) {
      setFullName((prev) =>
        prev.trim() ? prev : profile?.passportFullName || profile?.displayName || ''
      );
    }

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose, profile]);

  if (!isOpen) {
    return null;
  }

  const currentStep: 1 | 2 | 3 = !isPassportVerified
    ? 1
    : !storageGranted
      ? 2
      : 3;

  const modalTitle =
    currentStep === 1
      ? copy.modalTitleVerify
      : currentStep === 2
        ? copy.modalTitleStorage
        : copy.modalTitlePublish;

  const handlePassportSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setVerifyError(null);
    setVerifyBusy(true);
    try {
      const res = await onVerifyPassport(fullName, passportNumber);
      if (!res.ok) {
        setVerifyError(
          res.reason === 'name' ? copy.nameError : copy.passportError
        );
      }
    } finally {
      setVerifyBusy(false);
    }
  };

  const handleGrantStorage = async () => {
    setStorageError(null);
    setStorageBusy(true);
    try {
      const granted = await onRequestStoragePermission();
      if (!granted) {
        setStorageError(copy.storageDeniedError);
      }
    } finally {
      setStorageBusy(false);
    }
  };

  const handleGoogleSyncLink = async () => {
    setGoogleHintError(false);
    try {
      const user = await signInWithGoogleFirebase();
      if (user?.email) {
        setGoogleEmail(user.email);
        if (
          isPassportVerified &&
          profile?.passportFullName &&
          profile.passportMasked &&
          profile.passportDigest
        ) {
          await savePrivatePassportVerification({
            fullName: profile.passportFullName,
            passportMasked: profile.passportMasked,
            passportDigest: profile.passportDigest,
          }).catch(() => {});
        }
      } else {
        setGoogleHintError(true);
      }
    } catch {
      setGoogleHintError(true);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="publish-flow-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041710]/75 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#B8903E]/60 bg-white p-6 shadow-2xl dark:border-[#D4AE5C]/45 dark:bg-[#0B231A] dark:text-[#EDF4F1]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E3ECE8] pb-4 dark:border-[#1B4234]">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B3B2B] text-[#F4DC96] dark:bg-[#D4AE5C] dark:text-[#061A13]">
              {currentStep === 1 ? (
                <IdCard className="h-5 w-5" aria-hidden="true" />
              ) : currentStep === 2 ? (
                <FolderOpen className="h-5 w-5" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
            <div>
              <h2
                id="publish-flow-modal-title"
                className="font-editorial text-lg font-bold text-[#0B3B2B] sm:text-xl dark:text-white"
              >
                {modalTitle}
              </h2>

              {/* 3-Step Indicator */}
              <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                <span
                  className={`rounded-md px-2 py-0.5 ${
                    currentStep === 1
                      ? 'bg-[#0B3B2B] text-white dark:bg-[#D4AE5C] dark:text-[#061A13]'
                      : 'bg-[#EFF6F3] text-[#0B3B2B] dark:bg-[#13382B] dark:text-[#AEE6CF]'
                  }`}
                >
                  {copy.stepVerify}
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 ${
                    currentStep === 2
                      ? 'bg-[#0B3B2B] text-white dark:bg-[#D4AE5C] dark:text-[#061A13]'
                      : currentStep > 2
                        ? 'bg-[#EFF6F3] text-[#0B3B2B] dark:bg-[#13382B] dark:text-[#AEE6CF]'
                        : 'bg-[#F4F6F5] text-[#5C736A] dark:bg-[#082017] dark:text-[#8FB0A4]'
                  }`}
                >
                  {copy.stepStorage}
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 ${
                    currentStep === 3
                      ? 'bg-[#0B3B2B] text-white dark:bg-[#D4AE5C] dark:text-[#061A13]'
                      : 'bg-[#F4F6F5] text-[#5C736A] dark:bg-[#082017] dark:text-[#8FB0A4]'
                  }`}
                >
                  {copy.stepPublish}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeLabel}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#C7D8D1] text-[#3C5249] hover:bg-[#EFF6F3] dark:border-[#245644] dark:text-[#B5CBC2] dark:hover:bg-[#11372A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Step 1: Passport Verification */}
        {currentStep === 1 && (
          <div className="mt-5 space-y-4">
            <p className="text-xs leading-relaxed text-[#3C5249] sm:text-sm dark:text-[#CBE0D7]">
              {copy.verifyIntro}
            </p>

            <form onSubmit={handlePassportSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="publish-verify-fullname"
                  className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
                >
                  {copy.fullNameLabel}
                </label>
                <input
                  id="publish-verify-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={copy.fullNamePlaceholder}
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-sm text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="publish-verify-passport"
                  className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
                >
                  {copy.passportLabel}
                </label>
                <input
                  id="publish-verify-passport"
                  type="text"
                  value={passportNumber}
                  onChange={(e) => setPassportNumber(e.target.value)}
                  placeholder={copy.passportPlaceholder}
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-sm tracking-wider text-[#11241D] uppercase focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
                />
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#5C736A] dark:text-[#9DBCB0]">
                  {copy.passportHelper}
                </p>
              </div>

              {verifyError && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#8C161D]/35 bg-[#8C161D]/10 px-3 py-2 text-xs font-medium text-[#8C161D] dark:border-[#C94B56]/45 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]"
                >
                  {verifyError}
                </p>
              )}

              <button
                type="submit"
                disabled={verifyBusy}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0B3B2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#082B1F] disabled:opacity-50 dark:bg-[#D4AE5C] dark:text-[#061A13]"
              >
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                <span>{copy.verifySubmit}</span>
              </button>
            </form>

            {isFirebaseConfigured && (
              <div className="rounded-xl border border-[#DCE7E2] bg-[#FBFBF9] p-3.5 text-xs dark:border-[#1B4234] dark:bg-[#082017]">
                <p className="font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
                  {copy.googleSyncTitle}
                </p>
                <p className="mt-1 leading-relaxed text-[#5C736A] dark:text-[#9DBCB0]">
                  {copy.googleSyncBody}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {googleEmail ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0B3B2B]/25 bg-[#EFF6F3] px-3 py-1 text-xs font-semibold text-[#0B3B2B] dark:border-[#2E6B55] dark:bg-[#103227] dark:text-[#AEE6CF]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {copy.googleConnectedPrefix}: {googleEmail}
                      </span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void handleGoogleSyncLink()}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#0B3B2B] bg-white px-4 py-1 text-xs font-semibold text-[#0B3B2B] hover:bg-[#EFF6F3] dark:border-[#D4AE5C] dark:bg-[#0C261D] dark:text-[#D4AE5C]"
                    >
                      <span>{copy.googleSyncButton}</span>
                    </button>
                  )}
                </div>
                {googleHintError && (
                  <p className="mt-2 text-[11px] text-[#8C161D] dark:text-[#F5B4BA]">
                    {copy.googleSyncUnavailable}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Step 2: Device File & Storage Access Permission */}
        {currentStep === 2 && (
          <div className="mt-5 space-y-4">
            <div className="flex items-center gap-2 rounded-xl border border-[#0B3B2B]/25 bg-[#EFF6F3] px-3.5 py-2.5 text-xs font-semibold text-[#0B3B2B] dark:border-[#2E6B55] dark:bg-[#103227] dark:text-[#AEE6CF]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {copy.verifiedBadgePrefix}: {profile?.passportFullName} (
                {profile?.passportMasked})
              </span>
            </div>

            <div className="rounded-xl border border-[#DCE7E2] bg-[#F7F9FA] p-4 dark:border-[#1B4234] dark:bg-[#082017]">
              <p className="text-sm font-semibold text-[#0B3B2B] dark:text-white">
                {copy.storageIntro}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#5C736A] dark:text-[#9DBCB0]">
                {copy.storageDetails}
              </p>
            </div>

            {storageError && (
              <p
                role="alert"
                className="rounded-lg border border-[#8C161D]/35 bg-[#8C161D]/10 px-3 py-2 text-xs font-medium text-[#8C161D] dark:border-[#C94B56]/45 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]"
              >
                {storageError}
              </p>
            )}

            <button
              type="button"
              disabled={storageBusy}
              onClick={() => void handleGrantStorage()}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0B3B2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#082B1F] disabled:opacity-50 dark:bg-[#D4AE5C] dark:text-[#061A13]"
            >
              <FolderOpen className="h-4 w-4" aria-hidden="true" />
              <span>{copy.storageAllowButton}</span>
            </button>
          </div>
        )}

        {/* Step 3: Publish Form */}
        {currentStep === 3 && (
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#0B3B2B]/25 bg-[#EFF6F3] px-2.5 py-1 text-[#0B3B2B] dark:border-[#2E6B55] dark:bg-[#103227] dark:text-[#AEE6CF]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {copy.verifiedBadgePrefix}: {profile?.passportMasked}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#B8903E]/40 bg-[#FFFDF5] px-2.5 py-1 text-[#8F6A23] dark:border-[#D4AE5C]/35 dark:bg-[#13291E] dark:text-[#D4AE5C]">
                <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.storageBadgeText}</span>
              </span>
            </div>

            <PublishSection
              language={language}
              activeRole={activeRole}
              variant="modal"
              defaultOpen
              defaultPublisherName={profile?.passportFullName || profile?.displayName || ''}
              onPublish={(record, attachment) => {
                onPublish(record, attachment);
                onClose();
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
