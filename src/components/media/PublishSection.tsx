import React, {useState} from 'react';
import {
  Building2,
  CheckCircle2,
  FileCheck2,
  Lock,
  Paperclip,
  PlusCircle,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  createOfficialMediaRecord,
  validateOfficialMediaDraft,
} from '../../data/mediaBulletins';
import {
  validateMediaAttachment,
  type AttachmentMetadata,
} from '../../utils/devicePermissions';
import type {LanguageCode, UserRole} from '../../types/domain';

export interface MediaRecord {
  id: string;
  publishedAt: string;
  publishedBy: Record<LanguageCode, string>;
  location: Record<LanguageCode, string>;
  title: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
  fileName?: Record<LanguageCode, string>;
  attachmentMime?: string;
  attachmentSize?: number;
  attachmentPreviewUrl?: string;
  hashtags: string[];
  source: string;
  relatedTopicId?: number;
}

interface PublishSectionProps {
  language: LanguageCode;
  activeRole?: UserRole;
  variant?: 'inline' | 'modal';
  defaultOpen?: boolean;
  defaultPublisherName?: string;
  onPublish?: (record: MediaRecord, attachment?: AttachmentMetadata) => void;
}

const PUBLISH_COPY: Record<
  LanguageCode,
  {
    badge: string;
    title: string;
    body: string;
    ruleLabel: string;
    ruleButton: string;
    agencyOpenButton: string;
    agencyCloseButton: string;
    currentRolePrefix: string;
    roleNames: Record<UserRole, string>;
    violationNotice: string;
    formTitle: string;
    agencyVerifiedLabel: string;
    agencyNameLabel: string;
    agencyNamePlaceholder: string;
    dateLabel: string;
    sourceLabel: string;
    sourcePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    titleLabel: string;
    titlePlaceholder: string;
    descLabel: string;
    descPlaceholder: string;
    hashtagsLabel: string;
    hashtagsPlaceholder: string;
    fileLabel: string;
    fileHelper: string;
    fileRemoveLabel: string;
    fileSizeError: string;
    fileTypeError: string;
    privacyConfirmLabel: string;
    submitButton: string;
    publishedSuccess: string;
  }
> = {
  tg: {
    badge: 'Танҳо барои мақомоти ваколатдор',
    title: 'Тартиби нашри мавод ва медиаи расмӣ',
    body: 'Ҳуқуқи ҷойгир кардани маълумот, ҳодиса, акс ё навори нав дар платформаи «ҲИМОЯ» танҳо ба идораҳои дахлдор ва кормандони ваколатдор дода мешавад. Корбарони оддӣ наметавонанд мустақилона мавод нашр кунанд.',
    ruleLabel:
      'Ҳар як маводи тасдиқшуда бояд санаи дақиқ ва манбаи расмии қонунгузории ҶТ дошта бошад; ифшои маълумот ё чеҳраи ҷабрдида қатъиян манъ аст.',
    ruleButton: 'Санҷиши ҳуқуқи нашр',
    agencyOpenButton: 'Кабинети корманди ваколатдор',
    agencyCloseButton: 'Пӯшидани шакли расмӣ',
    currentRolePrefix: 'Нақши кунунӣ',
    roleNames: {
      guest: 'Меҳмон (танҳо мутолиа)',
      ordinary: 'Оддӣ корбар (мутолиа ва шарҳ)',
      applicant: 'Муроҷиаткунанда (муроҷиати махфӣ)',
    },
    violationNotice:
      'Огоҳии қоидавайронкунӣ: Нашри мустақилонаи мавод ё медиа барои ин нақш манъ аст. Сабаб: тибқи низоми амниятии «ҲИМОЯ», танҳо кормандони ваколатдори давлатӣ пас аз тасдиқи сана, манбаи қонунӣ ва набудани маълумоти шахсии ҷабрдида метавонанд маводи нав ҷойгир кунанд.',
    formTitle: 'Сабти расмии бюллетени мақомоти ваколатдор',
    agencyVerifiedLabel:
      'Тасдиқ мекунам, ки намояндаи расмии мақомоти ваколатдори ҶТ ҳастам (барои шаҳрвандони оддӣ манъ аст).',
    agencyNameLabel: 'Мақомот / Идораи расмӣ',
    agencyNamePlaceholder: 'Масалан: ВКД ҶТ ё Прокуратураи генералӣ',
    dateLabel: 'Санаи дақиқ (YYYY-MM-DD)',
    sourceLabel: 'Манбаи расмӣ (Қонун, Кодекс ё санад)',
    sourcePlaceholder: 'Масалан: Қонуни ҶТ № 1096, моддаи 130¹ КҶ ҶТ',
    locationLabel: 'Минтақа / Шаҳр',
    locationPlaceholder: 'Душанбе / Хоруғ',
    titleLabel: 'Сарлавҳаи расмии мавод',
    titlePlaceholder: 'Масалан: Роҳнамои санҷиши шартномаи корӣ',
    descLabel: 'Мазмуни тасдиқшуда ва дастури пешгирӣ',
    descPlaceholder:
      'Тавсияҳои расмӣ бидуни ном, чеҳра ё маълумоти шахсии ҷабрдида...',
    hashtagsLabel: 'Ҳештегҳо',
    hashtagsPlaceholder: '#Ҳимоя #Қонун #Амният',
    fileLabel: 'Интихоби файл аз дастгоҳ (акс, видео, PDF, ҳуҷҷат)',
    fileHelper: 'То 25 МБ (PNG, JPG, MP4, PDF, DOCX, TXT)',
    fileRemoveLabel: 'Хориҷ кардани файл',
    fileSizeError: 'Андозаи файл аз меъёри 25 МБ зиёд аст.',
    fileTypeError:
      'Навъи файл дастгирӣ намешавад. Лутфан акс, видео, PDF ё ҳуҷҷат интихоб кунед.',
    privacyConfirmLabel:
      'Тасдиқ мекунам, ки дар матн ва файл ном, чеҳра ё маълумоти ҷабрдида, айбдоркунӣ ё овозаи тасдиқнашуда вуҷуд надорад.',
    submitButton: 'Нашри расмӣ ва ирсоли огоҳӣ',
    publishedSuccess:
      'Маводи расмӣ ба феҳрист илова гардид ва огоҳиномаи фаврӣ ирсол шуд.',
  },
  ru: {
    badge: 'Только уполномоченные ведомства',
    title: 'Порядок публикации официальных материалов и медиа',
    body: 'Право размещать новые сведения, инциденты, фото или видео на платформе «ҲИМОЯ» предоставляется исключительно уполномоченным органам и сотрудникам. Обычные пользователи не могут самостоятельно публиковать посты.',
    ruleLabel:
      'Каждая публикация обязана содержать точную дату и официальный источник; раскрытие личности или лица пострадавших строго запрещено.',
    ruleButton: 'Проверить права публикации',
    agencyOpenButton: 'Форма ведомства',
    agencyCloseButton: 'Скрыть форму',
    currentRolePrefix: 'Текущая роль',
    roleNames: {
      guest: 'Гость (только чтение)',
      ordinary: 'Обычный пользователь (чтение и отзывы)',
      applicant: 'Заявитель (конфиденциальные обращения)',
    },
    violationNotice:
      'Уведомление о правиле: Самостоятельная публикация материалов для вашей роли запрещена. Причина: для исключения ложных слухов и раскрытия данных пострадавших публиковать материалы могут только уполномоченные государственные сотрудники при наличии даты и официального источника.',
    formTitle: 'Официальная публикация уполномоченного органа',
    agencyVerifiedLabel:
      'Подтверждаю полномочия сотрудника профильного ведомства РТ (для обычных пользователей запрещено).',
    agencyNameLabel: 'Ведомство / Орган',
    agencyNamePlaceholder: 'Например: МВД РТ или Генеральная прокуратура',
    dateLabel: 'Точная дата (YYYY-MM-DD)',
    sourceLabel: 'Официальный источник (Закон, УК РТ)',
    sourcePlaceholder: 'Например: Закон РТ № 1096, ст. 130¹ УК РТ',
    locationLabel: 'Регион / Город',
    locationPlaceholder: 'Душанбе / Хорог',
    titleLabel: 'Официальный заголовок',
    titlePlaceholder: 'Памятка по проверке трудового договора',
    descLabel: 'Официальное содержание материала',
    descPlaceholder:
      'Подтверждённая профилактическая информация без раскрытия данных пострадавших...',
    hashtagsLabel: 'Хэштеги',
    hashtagsPlaceholder: '#Ҳимоя #Закон #Безопасность',
    fileLabel: 'Выбор файла с устройства (фото, видео, PDF, документ)',
    fileHelper: 'До 25 МБ (PNG, JPG, MP4, PDF, DOCX, TXT)',
    fileRemoveLabel: 'Удалить файл',
    fileSizeError: 'Размер файла превышает допустимый предел 25 МБ.',
    fileTypeError:
      'Формат файла не поддерживается. Выберите фото, видео, PDF или документ.',
    privacyConfirmLabel:
      'Подтверждаю отсутствие имён, лиц и персональных данных пострадавших, обвинений жертвы и слухов.',
    submitButton: 'Опубликовать официально и уведомить',
    publishedSuccess:
      'Официальный материал добавлен, уведомление на устройство отправлено.',
  },
  uz: {
    badge: 'Faqat vakolatli idoralar uchun',
    title: 'Rasmiy ma’lumot va media joylashtirish tartibi',
    body: 'Platformaga yangi ma’lumot, hodisa, rasm yoki video joylash huquqi faqat tegishli idora va vakolatli xodimlarga beriladi; oddiy foydalanuvchilar mustaqil post yoki ma’lumot joylay olmaydi.',
    ruleLabel:
      'Har bir tasdiqlangan ma’lumotda aniq sana va rasmiy manba ko‘rsatilishi shart; jabrlanuvchining shaxsiy ma’lumoti yoki yuzini oshkor qilish qat’iy taqiqlanadi.',
    ruleButton: 'Joylash huquqini tekshirish',
    agencyOpenButton: 'Vakolatli idora shakli',
    agencyCloseButton: 'Shaklni yopish',
    currentRolePrefix: 'Joriy rol',
    roleNames: {
      guest: 'Mehmon (faqat o‘qish)',
      ordinary: 'Oddiy foydalanuvchi (o‘qish va fikrlar)',
      applicant: 'Murojaatchi (maxfiy murojaatlar)',
    },
    violationNotice:
      'Qoida ogohlantirishi: Ushbu rol uchun mustaqil ma’lumot yoki media joylash mumkin emas. Sabab: tasdiqlanmagan xabarlar, vahima kontenti va jabrlanuvchi shaxsini oshkor etishning oldini olish uchun nashr huquqi faqat rasmiy manba va sanani tasdiqlovchi vakolatli xodimlarga beriladi.',
    formTitle: 'Vakolatli idora tomonidan rasmiy ma’lumot kiritish',
    agencyVerifiedLabel:
      'Men Tojikiston Respublikasi vakolatli idorasi vakili ekanligimni tasdiqlayman (oddiy foydalanuvchilar uchun taqiqlangan).',
    agencyNameLabel: 'Vakolatli idora nomi',
    agencyNamePlaceholder: 'Masalan: TR IIV yoki Bosh prokuratura',
    dateLabel: 'Aniq sana (YYYY-MM-DD)',
    sourceLabel: 'Rasmiy manba (Qonun, Kodeks)',
    sourcePlaceholder: 'Masalan: TR Qonuni № 1096, JK 130¹-modda',
    locationLabel: 'Hudud / Shahar',
    locationPlaceholder: 'Dushanbe / Xorug‘',
    titleLabel: 'Rasmiy sarlavha',
    titlePlaceholder: 'Mehnat shartnomasini tekshirish qoidalari',
    descLabel: 'Tasdiqlangan ma’lumot matni',
    descPlaceholder:
      'Jabrlanuvchi shaxsiy ma’lumotlari va yuzini oshkor qilmaydigan rasmiy matn...',
    hashtagsLabel: 'Heshteglar',
    hashtagsPlaceholder: '#himoya #xavfsizlik #huquq',
    fileLabel: 'Qurilmadan fayl tanlash (rasm, video, PDF, hujjat)',
    fileHelper: '25 MB gacha (PNG, JPG, MP4, PDF, DOCX, TXT)',
    fileRemoveLabel: 'Faylni olib tashlash',
    fileSizeError: 'Fayl hajmi 25 MB limitidan oshib ketdi.',
    fileTypeError:
      'Fayl turi qo‘llab-quvvatlanmaydi. Rasm, video, PDF yoki hujjat tanlang.',
    privacyConfirmLabel:
      'Matn va faylda jabrlanuvchining ismi, yuzi, shaxsiy ma’lumotlari, ayblash va tasdiqlanmagan mish-mishlar yo‘qligini tasdiqlayman.',
    submitButton: 'Rasmiy joylash va bildirishnoma yuborish',
    publishedSuccess:
      'Rasmiy ma’lumot qo‘shildi va tezkor bildirishnoma yuborildi.',
  },
  en: {
    badge: 'Authorized Agencies Only',
    title: 'Official Media Publishing Governance',
    body: 'Permission to publish new briefings, incidents, photographs, or video records on ҲИМОЯ is restricted exclusively to authorized institutions and vetted personnel. Standard users cannot publish posts independently.',
    ruleLabel:
      'Every approved record must carry an exact date and verified statutory source; disclosing victim identities or faces is strictly prohibited.',
    ruleButton: 'Check Publishing Permission',
    agencyOpenButton: 'Authorized Agency Form',
    agencyCloseButton: 'Close Form',
    currentRolePrefix: 'Active role',
    roleNames: {
      guest: 'Guest (read-only access)',
      ordinary: 'Ordinary User (reading & topic feedback)',
      applicant: 'Applicant (confidential reports)',
    },
    violationNotice:
      'Rule Enforcement Notice: Independent publishing is blocked for this role. Reason: to prevent unverified rumors, victim exposure, and copyright violations, only authorized state officials may publish records backed by an exact date and official legal source.',
    formTitle: 'Authorized Agency Bulletin Submission',
    agencyVerifiedLabel:
      'I attest that I represent an authorized state agency (strictly prohibited for standard users).',
    agencyNameLabel: 'Authorizing Agency / Institution',
    agencyNamePlaceholder: 'e.g., Ministry of Internal Affairs of Tajikistan',
    dateLabel: 'Exact Date (YYYY-MM-DD)',
    sourceLabel: 'Official Legal Source',
    sourcePlaceholder: 'e.g., Law No. 1096 / Criminal Code Art. 130¹',
    locationLabel: 'Region / City',
    locationPlaceholder: 'Dushanbe / Khorog',
    titleLabel: 'Official Title',
    titlePlaceholder: 'Pre-departure labor contract verification notice',
    descLabel: 'Verified Advisory Content',
    descPlaceholder:
      'Calm, verified preventive guidance containing no victim PII or unverified claims...',
    hashtagsLabel: 'Hashtags',
    hashtagsPlaceholder: '#Protection #Law1096 #Safety',
    fileLabel: 'Select device file (photo, video, PDF, document)',
    fileHelper: 'Up to 25 MB (PNG, JPG, MP4, PDF, DOCX, TXT)',
    fileRemoveLabel: 'Remove file',
    fileSizeError: 'Selected file exceeds the 25 MB maximum size limit.',
    fileTypeError:
      'Unsupported file format. Choose an image, video, PDF, or document.',
    privacyConfirmLabel:
      'I confirm this entry and any attached file contain zero victim names, faces, personal data, victim-blaming, or unverified rumors.',
    submitButton: 'Publish Official Record & Notify',
    publishedSuccess:
      'Official record published and instant safety alert dispatched.',
  },
};

export const PublishSection: React.FC<PublishSectionProps> = ({
  language,
  activeRole = 'guest',
  variant = 'inline',
  defaultOpen = false,
  defaultPublisherName = '',
  onPublish,
}) => {
  const copy = PUBLISH_COPY[language];
  const [showRuleNotice, setShowRuleNotice] = useState(false);
  const [showAgencyForm, setShowAgencyForm] = useState(
    variant === 'modal' || defaultOpen
  );
  const [agencyVerified, setAgencyVerified] = useState(false);
  const [agencyName, setAgencyName] = useState(defaultPublisherName);
  const [publishedAt, setPublishedAt] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [source, setSource] = useState('');
  const [location, setLocation] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [hashtagsRaw, setHashtagsRaw] = useState('');
  const [attachment, setAttachment] = useState<AttachmentMetadata | undefined>(
    undefined
  );
  const [privacyConfirmed, setPrivacyConfirmed] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [publishedBanner, setPublishedBanner] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormError(null);
    const file = event.target.files?.[0];
    if (!file) {
      setAttachment(undefined);
      return;
    }

    const check = validateMediaAttachment({
      name: file.name,
      type: file.type,
      size: file.size,
    });
    if (!check.ok) {
      event.target.value = '';
      setAttachment(undefined);
      setFormError(
        check.reason === 'size' ? copy.fileSizeError : copy.fileTypeError
      );
      return;
    }

    const canPreviewImage =
      file.type.startsWith('image/') && file.size <= 2 * 1024 * 1024;
    if (canPreviewImage && typeof FileReader !== 'undefined') {
      const reader = new FileReader();
      reader.onload = () => {
        setAttachment({
          name: file.name,
          type: file.type,
          size: file.size,
          previewUrl:
            typeof reader.result === 'string' ? reader.result : undefined,
        });
      };
      reader.readAsDataURL(file);
      return;
    }

    const canPreviewVideo =
      file.type.startsWith('video/') &&
      file.size <= 15 * 1024 * 1024 &&
      typeof URL !== 'undefined' &&
      typeof URL.createObjectURL === 'function';

    setAttachment({
      name: file.name,
      type: file.type,
      size: file.size,
      previewUrl: canPreviewVideo ? URL.createObjectURL(file) : undefined,
    });
  };

  const handleAgencySubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);
    setPublishedBanner(false);

    const validation = validateOfficialMediaDraft(
      {
        agencyName,
        agencyVerified,
        publishedAt,
        source,
        location,
        title,
        description,
        hashtagsRaw,
        attachment,
        privacyConfirmed,
      },
      language
    );

    if (!validation.ok) {
      setFormError(validation.reason);
      return;
    }

    const record = createOfficialMediaRecord({
      agencyName,
      agencyVerified,
      publishedAt,
      source,
      location,
      title,
      description,
      hashtagsRaw,
      attachment,
      privacyConfirmed,
    });

    onPublish?.(record, attachment);
    setTitle('');
    setDescription('');
    setHashtagsRaw('');
    setAttachment(undefined);
    setPrivacyConfirmed(false);
    setAgencyVerified(false);
    if (variant !== 'modal') {
      setShowAgencyForm(false);
    }
    setPublishedBanner(true);
  };

  const formContent = (
    <form
      onSubmit={handleAgencySubmit}
      className={
        variant === 'modal'
          ? 'space-y-3.5'
          : 'mt-4 space-y-3 rounded-xl border border-[#DCE7E2] bg-white p-4 dark:border-[#1B4234] dark:bg-[#0C261D]'
      }
    >
      {variant !== 'modal' && (
        <h4 className="font-editorial text-sm font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
          {copy.formTitle}
        </h4>
      )}

      <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-[#B8903E]/40 bg-[#FFFDF5] p-2.5 text-xs font-medium text-[#11241D] dark:border-[#D4AE5C]/35 dark:bg-[#13291E] dark:text-[#EDF4F1]">
        <input
          type="checkbox"
          checked={agencyVerified}
          onChange={(e) => setAgencyVerified(e.target.checked)}
          className="mt-0.5 accent-[#0B3B2B]"
        />
        <span>{copy.agencyVerifiedLabel}</span>
      </label>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="official-agency-name"
            className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
          >
            {copy.agencyNameLabel}
          </label>
          <input
            id="official-agency-name"
            type="text"
            value={agencyName}
            onChange={(e) => setAgencyName(e.target.value)}
            placeholder={copy.agencyNamePlaceholder}
            className="mt-1 min-h-[38px] w-full rounded-lg border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-xs text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
          />
        </div>

        <div>
          <label
            htmlFor="official-publish-date"
            className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
          >
            {copy.dateLabel}
          </label>
          <input
            id="official-publish-date"
            type="date"
            value={publishedAt}
            onChange={(e) => setPublishedAt(e.target.value)}
            className="mt-1 min-h-[38px] w-full rounded-lg border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-xs text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="official-source-input"
            className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
          >
            {copy.sourceLabel}
          </label>
          <input
            id="official-source-input"
            type="text"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder={copy.sourcePlaceholder}
            className="mt-1 min-h-[38px] w-full rounded-lg border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-xs text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
          />
        </div>

        <div>
          <label
            htmlFor="official-location-input"
            className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
          >
            {copy.locationLabel}
          </label>
          <input
            id="official-location-input"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder={copy.locationPlaceholder}
            className="mt-1 min-h-[38px] w-full rounded-lg border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-xs text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="official-title-input"
            className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
          >
            {copy.titleLabel}
          </label>
          <input
            id="official-title-input"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={copy.titlePlaceholder}
            className="mt-1 min-h-[38px] w-full rounded-lg border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-xs text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
          />
        </div>

        <div>
          <label
            htmlFor="official-hashtags-input"
            className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
          >
            {copy.hashtagsLabel}
          </label>
          <input
            id="official-hashtags-input"
            type="text"
            value={hashtagsRaw}
            onChange={(e) => setHashtagsRaw(e.target.value)}
            placeholder={copy.hashtagsPlaceholder}
            className="mt-1 min-h-[38px] w-full rounded-lg border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-xs text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="official-desc-input"
          className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
        >
          {copy.descLabel}
        </label>
        <textarea
          id="official-desc-input"
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={copy.descPlaceholder}
          className="mt-1 w-full rounded-lg border border-[#C7D8D1] bg-[#F7F9FA] p-2.5 text-xs text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
        />
      </div>

      <div className="rounded-lg border border-dashed border-[#B7CCC4] bg-[#F7F9FA] p-3 dark:border-[#245644] dark:bg-[#082017]">
        <label
          htmlFor="official-file-input"
          className="flex items-center gap-2 text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
        >
          <Paperclip className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{copy.fileLabel}</span>
        </label>
        <p className="mt-0.5 text-[11px] text-[#5C736A] dark:text-[#9DBCB0]">
          {copy.fileHelper}
        </p>
        <input
          id="official-file-input"
          type="file"
          accept="image/*,video/*,.pdf,.doc,.docx,.txt"
          onChange={handleFileChange}
          className="mt-2 block w-full text-xs text-[#3C5249] file:mr-3 file:rounded-full file:border file:border-[#0B3B2B]/30 file:bg-white file:px-3 file:py-1 file:text-xs file:font-semibold file:text-[#0B3B2B] hover:file:bg-[#EFF6F3] dark:text-[#B5CBC2] dark:file:border-[#D4AE5C]/40 dark:file:bg-[#0C261D] dark:file:text-[#D4AE5C]"
        />
        {attachment && (
          <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-[#DCE7E2] bg-white px-3 py-2 text-xs dark:border-[#1B4234] dark:bg-[#0C261D]">
            <span className="truncate font-semibold text-[#0B3B2B] dark:text-[#EDF4F1]">
              {attachment.name} ({Math.max(1, Math.round(attachment.size / 1024))} KB)
            </span>
            <button
              type="button"
              onClick={() => setAttachment(undefined)}
              aria-label={copy.fileRemoveLabel}
              className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#8C161D] hover:underline dark:text-[#F5B4BA]"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              <span>{copy.fileRemoveLabel}</span>
            </button>
          </div>
        )}
      </div>

      <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-[#8C161D]/25 bg-[#FFFDF9] p-2.5 text-xs font-medium text-[#11241D] dark:border-[#C94B56]/35 dark:bg-[#10241C] dark:text-[#EDF4F1]">
        <input
          type="checkbox"
          checked={privacyConfirmed}
          onChange={(e) => setPrivacyConfirmed(e.target.checked)}
          className="mt-0.5 accent-[#0B3B2B]"
        />
        <span>{copy.privacyConfirmLabel}</span>
      </label>

      {formError && (
        <p
          role="alert"
          className="rounded-lg border border-[#8C161D]/35 bg-[#8C161D]/10 px-3 py-2 text-xs font-medium text-[#8C161D] dark:border-[#C94B56]/45 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]"
        >
          {formError}
        </p>
      )}

      <button
        type="submit"
        className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0B3B2B] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
      >
        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{copy.submitButton}</span>
      </button>
    </form>
  );

  if (variant === 'modal') {
    return (
      <div className="space-y-3">
        {publishedBanner && (
          <p
            role="status"
            className="flex items-center gap-2 rounded-xl border border-[#0B3B2B]/30 bg-[#EFF6F3] px-3.5 py-2.5 text-xs font-semibold text-[#0B3B2B] dark:border-[#2E6B55] dark:bg-[#0C261D] dark:text-[#AEE6CF]"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.publishedSuccess}</span>
          </p>
        )}
        {formContent}
      </div>
    );
  }

  return (
    <section className="rounded-2xl border border-[#B8903E]/45 bg-[#FFFDF5] p-5 shadow-sm dark:border-[#D4AE5C]/35 dark:bg-[#10291F]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0B3B2B]/20 bg-white text-[#0B3B2B] dark:border-[#245644] dark:bg-[#082017] dark:text-[#D4AE5C]">
            <Building2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#B8903E]/40 bg-white px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#8F6A23] uppercase dark:border-[#D4AE5C]/40 dark:bg-[#082017] dark:text-[#D4AE5C]">
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>{copy.badge}</span>
              </span>
              <span className="rounded-md border border-[#C7D8D1] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#3C5249] dark:border-[#245644] dark:bg-[#082017] dark:text-[#B5CBC2]">
                {copy.currentRolePrefix}:{' '}
                <strong className="text-[#0B3B2B] dark:text-[#EDF4F1]">
                  {copy.roleNames[activeRole]}
                </strong>
              </span>
            </div>
            <h3 className="font-editorial mt-2 text-lg font-bold text-[#0B3B2B] dark:text-white">
              {copy.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3C5249] sm:text-sm dark:text-[#CBE0D7]">
              {copy.body}
            </p>
            <p className="mt-2 flex items-start gap-1.5 text-xs leading-relaxed text-[#5C736A] dark:text-[#9DBCB0]">
              <FileCheck2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B3B2B] dark:text-[#D4AE5C]"
                aria-hidden="true"
              />
              <span>{copy.ruleLabel}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowRuleNotice((prev) => !prev)}
            aria-expanded={showRuleNotice}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#0B3B2B] bg-white px-4 py-1.5 text-xs font-semibold text-[#0B3B2B] transition-colors hover:bg-[#0B3B2B] hover:text-white dark:border-[#D4AE5C] dark:bg-[#082017] dark:text-[#D4AE5C] dark:hover:bg-[#D4AE5C] dark:hover:text-[#061A13]"
          >
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.ruleButton}</span>
          </button>

          {onPublish && (
            <button
              type="button"
              onClick={() => {
                setShowAgencyForm((prev) => !prev);
                setFormError(null);
              }}
              aria-expanded={showAgencyForm}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#0B3B2B] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
            >
              <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {showAgencyForm
                  ? copy.agencyCloseButton
                  : copy.agencyOpenButton}
              </span>
            </button>
          )}
        </div>
      </div>

      {showRuleNotice && (
        <p
          role="status"
          className="mt-3 rounded-xl border border-[#8C161D]/30 bg-[#8C161D]/10 px-3.5 py-2.5 text-xs leading-relaxed font-medium text-[#8C161D] dark:border-[#C94B56]/40 dark:bg-[#7F1D24]/25 dark:text-[#F5B4BA]"
        >
          {copy.violationNotice}
        </p>
      )}

      {publishedBanner && (
        <p
          role="status"
          className="mt-3 flex items-center gap-2 rounded-xl border border-[#0B3B2B]/30 bg-[#EFF6F3] px-3.5 py-2.5 text-xs font-semibold text-[#0B3B2B] dark:border-[#2E6B55] dark:bg-[#0C261D] dark:text-[#AEE6CF]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{copy.publishedSuccess}</span>
        </p>
      )}

      {showAgencyForm && onPublish && formContent}
    </section>
  );
};

