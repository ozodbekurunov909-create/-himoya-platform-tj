import React, {useEffect, useState} from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCopy,
  LogOut,
  PhoneCall,
  ShieldAlert,
} from 'lucide-react';
import {Breadcrumbs} from '../components/ui/Breadcrumbs';
import {SITE_CONFIG} from '../config/site';
import {getEmergencyContactSlots} from '../data/homepage';
import {SECURITY_TRANSLATIONS} from '../i18n/securityTranslations';
import {UI_TRANSLATIONS} from '../i18n/translations';
import type {LanguageCode, RouteId, UserRole} from '../types/domain';

interface SosModuleProps {
  language: LanguageCode;
  activeRole?: UserRole;
  onNavigate: (route: RouteId) => void;
  onOpenSosModal: () => void;
  onOpenAuthGate?: () => void;
}

const SOS_COPY: Record<
  LanguageCode,
  {
    subtitle: string;
    honestyBanner: string;
    actionStepsTitle: string;
    actionSteps: string[];
    directoryTitle: string;
    statusPending: string;
    statusVerified: string;
    prepTitle: string;
    prepIntro: string;
    locationLabel: string;
    locationPlaceholder: string;
    situationLabel: string;
    situations: string[];
    confirmLabel: string;
    prepareButton: string;
    copyButton: string;
    copiedNotice: string;
    privacyReminder: string;
  }
> = {
  tg: {
    subtitle:
      'Роҳнамои амни амали фаврӣ, феҳристи ниҳодҳои салоҳиятдори Ҷумҳурии Тоҷикистон ва омодасозии маълумот бо тасдиқи ошкорои корбар.',
    honestyBanner:
      'Платформаи «ҲИМОЯ» ҳеҷ гоҳ занг ё паёми худкорро бидуни иҷозати шумо намефиристад ва рақамҳои тасдиқнашударо эҷод намекунад. Тамосҳои расмӣ пас аз тасдиқи мақомоти Ҷумҳурии Тоҷикистон ворид мегарданд.',
    actionStepsTitle: 'Се қадами аввалия ҳангоми хатари фаврӣ',
    actionSteps: [
      'Ба ҷои равшан ва серодам бароед; агар имкон бошад, назди мақомоти маҳаллӣ, постгоҳи полис ё беморхона равед.',
      'Агар шиноснома дар дасти шумо набошад, нусха ё акси он ва ному суроғаи сафоратхонаи ҶТ-ро дар хотир нигоҳ доред.',
      'Дар ҳолати таъқиб ё назорати телефон, пас аз ирсоли маълумот аз тугмаи «Баромади фаврӣ» истифода баред.',
    ],
    directoryTitle: 'Ниҳодҳои салоҳиятдори Ҷумҳурии Тоҷикистон',
    statusPending: 'Дар интизори тасдиқи расмии рақам',
    statusVerified: 'Рақами тасдиқшуда',
    prepTitle: 'Омодасозии бехатари паёми кӯмак (танҳо дар дастгоҳи шумо)',
    prepIntro:
      'Ин васила ягон маълумотро ба интернет ё сервер намефиристад. Танҳо матни дақиқро барои фиристодан ба наздики боэътимод ё мақомот омода месозад.',
    locationLabel: 'Кишвар ва шаҳри будубош (тақрибан)',
    locationPlaceholder: 'Масалан: шаҳр, кӯча ё наздикии истгоҳ...',
    situationLabel: 'Вазъияти мухтасар',
    situations: [
      'Шиносномаамро гирифтаанд ва баргардондан намехоҳанд',
      'Баромадани озодро маҳдуд кардаанд ё таҳдид мекунанд',
      'Ба ёрии тиббӣ, паноҳгоҳ ё консулгарӣ ниёз дорам',
    ],
    confirmLabel:
      'Ман мефаҳмам, ки ин барнома паёмро худкор намефиристад ва матнро танҳо барои нусхагирӣ дар дастгоҳи худам омода месозам.',
    prepareButton: 'Омода кардани матн',
    copyButton: 'Нусхагирии матн барои фиристодан',
    copiedNotice: 'Матн ба хотираи муваққатии дастгоҳ нусха шуд.',
    privacyReminder:
      'Махфият: Номи пурраи ҷабрдида ё аксҳои шахсиро дар гурӯҳҳои кушоди интернетӣ нашр накунед.',
  },
  ru: {
    subtitle:
      'Безопасный алгоритм экстренных действий, реестр уполномоченных органов РТ и локальный конструктор обращения.',
    honestyBanner:
      'Платформа «ҲИМОЯ» не имитирует автоматическую отправку SOS и не публикует вымышленные номера телефонов. Официальные номера добавляются только после подтверждения госорганами РТ.',
    actionStepsTitle: 'Три первых шага при непосредственной угрозе',
    actionSteps: [
      'Постарайтесь выйти в безопасное людное место, к посту полиции, в медучреждение или официальное представительство.',
      'Даже если паспорт удержан, обратитесь в посольство/консульство РТ — свидетельство на возвращение оформляется после установления личности.',
      'Если телефон могут проверять, после завершения используйте кнопку «Быстрый выход».',
    ],
    directoryTitle: 'Уполномоченные ведомства Республики Таджикистан',
    statusPending: 'Номер ожидает официального подтверждения',
    statusVerified: 'Подтверждённый номер',
    prepTitle: 'Локальная подготовка сообщения о помощи (только на вашем устройстве)',
    prepIntro:
      'Этот инструмент не отправляет данные на сервер. Он помогает сформулировать чёткое сообщение для отправки доверенному лицу или ведомству с вашего устройства.',
    locationLabel: 'Город и примерное местонахождение',
    locationPlaceholder: 'Например: город, ориентир или адрес...',
    situationLabel: 'Характер ситуации',
    situations: [
      'Удерживают паспорт и отказываются возвращать',
      'Ограничивают свободу передвижения или угрожают',
      'Срочно нужна консульская, медицинская или правовая помощь',
    ],
    confirmLabel:
      'Я понимаю, что платформа не отправляет сообщение автоматически, а лишь формирует текст на моём устройстве.',
    prepareButton: 'Сформировать текст',
    copyButton: 'Скопировать текст обращения',
    copiedNotice: 'Текст скопирован в буфер обмена устройства.',
    privacyReminder:
      'Конфиденциальность: не публикуйте ФИО и фотографии пострадавшего в открытых чатах.',
  },
  uz: {
    subtitle:
      'Favqulodda vaziyatda xavfsiz harakatlanish bo‘yicha qo‘llanma, Tojikiston Respublikasi vakolatli organlari ro‘yxati va murojaat matni tayyorlash vositasi.',
    honestyBanner:
      '«ҲИМОЯ» platformasi hech qachon ruxsatsiz avtomatik SOS yubormaydi va taxminiy telefon raqamlarini o‘ylab topmaydi. Rasmiy raqamlar faqat davlat organlari tasdig‘idan so‘ng kiritiladi.',
    actionStepsTitle: 'Xavf tug‘ilganda dastlabki uchta qadam',
    actionSteps: [
      'Imkon qadar tezroq yorug‘ va gavjum joyga, politsiya bo‘limi yoki tibbiyot muassasasiga chiqishga harakat qiling.',
      'Pasportingiz olib qo‘yilgan bo‘lsa ham Tojikiston elchixonasi yoki konsulligiga murojaat qiling — shaxs tasdiqlangach qaytish hujjati beriladi.',
      'Agar telefoningiz tekshirilishidan xavfsirang, oxirida «Tezkor chiqish» tugmasidan foydalaning.',
    ],
    directoryTitle: 'Tojikiston Respublikasining vakolatli idoralari',
    statusPending: 'Raqam rasmiy tasdiq kutilmoqda',
    statusVerified: 'Tasdiqlangan raqam',
    prepTitle: 'Yordam xabarini qurilmangizda xavfsiz tayyorlash',
    prepIntro:
      'Bu vosita internetga hech qanday ma’lumot yubormaydi. Faqat ishonchli yaqiningiz yoki rasmiy idoraga yuborish uchun aniq matn tuzadi.',
    locationLabel: 'Shahar va taxminiy manzil',
    locationPlaceholder: 'Masalan: shahar, ko‘cha yoki mo‘ljal...',
    situationLabel: 'Vaziyat turi',
    situations: [
      'Pasportimni olib qo‘yishgan va qaytarib berishmayapti',
      'Harakatlanish erkinligim cheklangan yoki tahdid bo‘lmoqda',
      'Shoshilinch tibbiy, boshpana yoki konsullik yordami kerak',
    ],
    confirmLabel:
      'Platforma xabarni avtomatik yubormasligini, matn faqat o‘z qurilmamda nusxalash uchun tayyorlanishini tushunaman.',
    prepareButton: 'Matnni tayyorlash',
    copyButton: 'Matndan nusxa olish',
    copiedNotice: 'Matn qurilma xotirasiga nusxalandi.',
    privacyReminder:
      'Maxfiylik: Jabrlanuvchining ismi-sharifi yoki suratini ochiq guruhlarda tarqatmang.',
  },
  en: {
    subtitle:
      'Safe emergency response checklist, official Tajikistan institutions directory, and a device-local message preparation aid.',
    honestyBanner:
      'The ҲИМОЯ platform never simulates automated SOS transmission and never invents unverified hotline numbers. Official numbers are published strictly upon institutional verification.',
    actionStepsTitle: 'Three Immediate Safety Actions',
    actionSteps: [
      'Move toward a well-lit public location, police station, hospital, or transit authority post if safe to do so.',
      'Even if your passport was confiscated, contact the nearest Tajikistan Embassy or Consulate — official return documents can be issued once identity is verified.',
      'If someone monitors your device, use the Quick Exit button when leaving this page.',
    ],
    directoryTitle: 'Competent Institutions of Tajikistan',
    statusPending: 'Pending official number verification',
    statusVerified: 'Verified Hotline',
    prepTitle: 'Device-Local Help Message Builder',
    prepIntro:
      'This helper transmits nothing to any server. It prepares a clear summary text on your own device that you choose whether to send to trusted family or authorities.',
    locationLabel: 'Approximate city & landmark',
    locationPlaceholder: 'Example: city, street, or transit landmark...',
    situationLabel: 'Situation summary',
    situations: [
      'Passport is withheld and not returned',
      'Freedom of movement is restricted or threats are made',
      'Urgent medical, shelter, or consular assistance needed',
    ],
    confirmLabel:
      'I understand this tool does not automatically dispatch SOS messages and only prepares local text on my device.',
    prepareButton: 'Prepare Message',
    copyButton: 'Copy Prepared Text',
    copiedNotice: 'Prepared text copied to your device clipboard.',
    privacyReminder:
      'Privacy notice: Do not post a victim’s full name or identifiable photos in public chats.',
  },
};

export const SosModule: React.FC<SosModuleProps> = ({
  language,
  activeRole = 'guest',
  onNavigate,
  onOpenSosModal,
  onOpenAuthGate,
}) => {
  const ui = UI_TRANSLATIONS[language];
  const sec = SECURITY_TRANSLATIONS[language];
  const copy = SOS_COPY[language];
  const contactSlots = getEmergencyContactSlots(language);

  const [locationText, setLocationText] = useState('');
  const [situationIndex, setSituationIndex] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const [preparedText, setPreparedText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPreparedText('');
    setCopied(false);
  }, [language]);

  const selectedSituation =
    copy.situations[situationIndex] ?? copy.situations[0];

  const handlePrepare = (event: React.FormEvent) => {
    event.preventDefault();
    if (!confirmed) return;
    const cleanedLocation = locationText.trim() || '—';
    setPreparedText(
      `ҲИМОЯ / SOS:\n${copy.locationLabel}: ${cleanedLocation}\n${copy.situationLabel}: ${selectedSituation}`
    );
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="winter-frost-surface py-8 sm:py-10">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            language={language}
            items={[{label: ui.navLabels.sos, current: true}]}
            onNavigateHome={onNavigate}
          />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#C7D8D1] bg-white px-4 py-1.5 text-xs font-semibold text-[#0B3B2B] transition-colors hover:bg-[#EBF2F6] dark:border-[#1E4A3B] dark:bg-[#0C261D] dark:text-[#EDF4F1]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.backToHome}</span>
            </button>

            <a
              href={SITE_CONFIG.quickExitUrl}
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-full bg-[#8C161D] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#6E1117]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.quickExitLabel}</span>
            </a>
          </div>
        </div>

        {/* Module Header */}
        <section className="mb-6 rounded-2xl border border-[#8C161D]/35 bg-white p-6 shadow-sm sm:p-7 dark:border-[#C94B56]/40 dark:bg-[#0C261D]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#8C161D]/30 bg-[#8C161D]/10 text-[#8C161D] dark:border-[#C94B56]/40 dark:bg-[#7F1D24]/25 dark:text-[#F5B4BA]">
                <PhoneCall className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="max-w-2xl">
                <p className="tabular-nums text-xs font-semibold tracking-wider text-[#8C161D] uppercase dark:text-[#F5B4BA]">
                  03 · {ui.brandTitle}
                </p>
                <h1 className="font-editorial mt-1 text-2xl font-bold text-[#0B3B2B] sm:text-3xl dark:text-white">
                  {ui.moduleTitles.sos}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-[#3C5249] sm:text-base dark:text-[#B5CBC2]">
                  {copy.subtitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenSosModal}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#8C161D]/40 bg-[#8C161D]/10 px-4 py-2 text-xs font-semibold text-[#8C161D] hover:bg-[#8C161D]/20 dark:border-[#C94B56]/50 dark:text-[#F5B4BA]"
            >
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>{ui.sosHeaderButton}</span>
            </button>
          </div>

          <div className="mt-6 rounded-xl border border-[#8C161D]/30 bg-[#8C161D]/5 p-4 text-xs leading-relaxed text-[#11241D] sm:text-sm dark:border-[#C94B56]/40 dark:bg-[#7F1D24]/20 dark:text-[#EDF4F1]">
            {copy.honestyBanner}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Safety Action Steps & Localized Institutions */}
          <div className="space-y-6 lg:col-span-7">
            <section className="rounded-2xl border border-[#D4E2DC] bg-white p-6 shadow-sm dark:border-[#1B4234] dark:bg-[#0C261D]">
              <h2 className="font-editorial text-xl font-bold text-[#0B3B2B] dark:text-white">
                {copy.actionStepsTitle}
              </h2>
              <ol className="mt-4 space-y-3">
                {copy.actionSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 rounded-xl border border-[#E3ECE8] bg-[#FBFBF9] p-4 text-sm leading-relaxed text-[#11241D] dark:border-[#1B4234] dark:bg-[#082017] dark:text-[#EDF4F1]"
                  >
                    <span className="tabular-nums flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8C161D] text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-2xl border border-[#D4E2DC] bg-white p-6 shadow-sm dark:border-[#1B4234] dark:bg-[#0C261D]">
              <h2 className="font-editorial text-xl font-bold text-[#0B3B2B] dark:text-white">
                {copy.directoryTitle}
              </h2>
              <div className="mt-4 space-y-4">
                {contactSlots.map((slot) => (
                  <article
                    key={slot.id}
                    className="rounded-xl border border-[#DCE7E2] bg-[#F7F9FA] p-4 dark:border-[#1B4234] dark:bg-[#082017]"
                  >
                    <p className="text-xs font-medium text-[#5C736A] dark:text-[#9DBCB0]">
                      {slot.availability}
                    </p>
                    <h3 className="font-editorial mt-1 text-base font-bold text-[#0B3B2B] dark:text-white">
                      {slot.institution}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
                      {slot.roleDescription}
                    </p>
                    <div className="mt-3 border-t border-[#E3ECE8] pt-2.5 text-xs dark:border-[#1B4234]">
                      <p className="font-semibold text-[#8C161D] dark:text-[#F5B4BA]">
                        {slot.isVerifiedNumber
                          ? copy.statusVerified
                          : copy.statusPending}
                      </p>
                      <p className="mt-0.5 text-[#3C5249] dark:text-[#B5CBC2]">
                        {slot.phoneDisplay}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Device-Local Message Builder */}
          <aside className="lg:col-span-5">
            <section className="rounded-2xl border border-[#B8903E]/45 bg-white p-6 shadow-sm dark:border-[#D4AE5C]/40 dark:bg-[#0C261D]">
              <h2 className="font-editorial text-xl font-bold text-[#0B3B2B] dark:text-white">
                {copy.prepTitle}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
                {copy.prepIntro}
              </p>

              <form onSubmit={handlePrepare} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="sos-location-input"
                    className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
                  >
                    {copy.locationLabel}
                  </label>
                  <input
                    id="sos-location-input"
                    type="text"
                    value={locationText}
                    onChange={(event) => setLocationText(event.target.value)}
                    placeholder={copy.locationPlaceholder}
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-sm text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
                  />
                </div>

                <fieldset>
                  <legend className="text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]">
                    {copy.situationLabel}
                  </legend>
                  <div className="mt-2 space-y-2">
                    {copy.situations.map((item, idx) => (
                      <label
                        key={item}
                        className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#DCE7E2] bg-[#FBFBF9] p-3 text-xs leading-relaxed text-[#11241D] dark:border-[#1B4234] dark:bg-[#082017] dark:text-[#EDF4F1]"
                      >
                        <input
                          type="radio"
                          name="sos-situation"
                          checked={situationIndex === idx}
                          onChange={() => setSituationIndex(idx)}
                          className="mt-0.5 accent-[#8C161D]"
                        />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#8C161D]/30 bg-[#8C161D]/5 p-3 text-xs leading-relaxed text-[#11241D] dark:border-[#C94B56]/40 dark:bg-[#7F1D24]/20 dark:text-[#EDF4F1]">
                  <input
                    type="checkbox"
                    checked={confirmed}
                    onChange={(event) => setConfirmed(event.target.checked)}
                    className="mt-0.5 accent-[#8C161D]"
                  />
                  <span>{copy.confirmLabel}</span>
                </label>

                <button
                  type="submit"
                  disabled={!confirmed}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#8C161D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E1117] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {copy.prepareButton}
                </button>
              </form>

              {preparedText && (
                <div className="mt-5 space-y-3 border-t border-[#E3ECE8] pt-4 dark:border-[#1B4234]">
                  <pre className="whitespace-pre-wrap rounded-xl border border-[#D4E2DC] bg-[#F7F9FA] p-3 text-xs leading-relaxed text-[#11241D] dark:border-[#1B4234] dark:bg-[#082017] dark:text-[#EDF4F1]">
                    {preparedText}
                  </pre>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full border border-[#0B3B2B] bg-white px-4 py-2 text-xs font-semibold text-[#0B3B2B] hover:bg-[#EBF2F6] dark:border-[#D4AE5C] dark:bg-[#082017] dark:text-[#D4AE5C]"
                  >
                    <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.copyButton}</span>
                  </button>

                  {copied && (
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B3B2B] dark:text-[#D4AE5C]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.copiedNotice}</span>
                    </p>
                  )}
                </div>
              )}

              <div className="mt-5 flex items-start gap-2 border-t border-[#E3ECE8] pt-4 text-xs text-[#3C5249] dark:border-[#1B4234] dark:text-[#B5CBC2]">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9A742B] dark:text-[#D4AE5C]"
                  aria-hidden="true"
                />
                <p>{copy.privacyReminder}</p>
              </div>
            </section>

            {/* Encrypted Applicant Portal Link */}
            <section className="mt-6 rounded-2xl border border-[#0B3B2B]/30 bg-white p-5 shadow-sm dark:border-[#1B4234] dark:bg-[#0C261D]">
              <p className="text-xs font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
                {sec.roleApplicantTitle}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
                {activeRole === 'ordinary'
                  ? sec.rbacOrdinaryBlockedBody
                  : sec.roleApplicantDesc}
              </p>
              <button
                type="button"
                onClick={() =>
                  activeRole !== 'applicant' && onOpenAuthGate
                    ? onOpenAuthGate()
                    : onNavigate('settings')
                }
                className="mt-3 inline-flex min-h-[38px] items-center justify-center rounded-full border border-[#0B3B2B] bg-[#F7F9FA] px-4 py-1.5 text-xs font-semibold text-[#0B3B2B] hover:bg-[#0B3B2B] hover:text-white dark:border-[#D4AE5C] dark:bg-[#082017] dark:text-[#D4AE5C]"
              >
                {activeRole === 'applicant'
                  ? sec.authGate.openSettingsWorkspace
                  : sec.feedbackLoginButton}
              </button>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
};
