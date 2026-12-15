import type {MediaRecord} from '../components/media/PublishSection';
import type {LanguageCode} from '../types/domain';
import type {AttachmentMetadata} from '../utils/devicePermissions';
import {getLocalizedOfficialSource} from './officialSources';

export const OFFICIAL_MEDIA_BULLETINS: readonly MediaRecord[] = [
  {
    id: 'media-law-1096',
    publishedAt: '2014-07-26',
    publishedBy: {
      tg: 'Маркази миллии қонунгузории назди Президенти ҶТ',
      ru: 'Национальный центр законодательства при Президенте РТ',
      uz: 'TR Prezidenti huzuridagi Milliy qonunchilik markazi',
      en: 'National Center for Legislation under the President of Tajikistan',
    },
    location: {
      tg: 'Ҷумҳурии Тоҷикистон (Душанбе)',
      ru: 'Республика Таджикистан (Душанбе)',
      uz: 'Tojikiston Respublikasi (Dushanbe)',
      en: 'Republic of Tajikistan (Dushanbe)',
    },
    title: {
      tg: 'Тафсири меъёрҳои асосии Қонуни ҶТ № 1096 оид ба ҳимояи ҷабрдидагон',
      ru: 'Разъяснение ключевых норм Закона РТ № 1096 о защите пострадавших',
      uz: 'TR Qonuni № 1096 bo‘yicha jabrlanuvchilarni himoya qilish me’yorlari sharhi',
      en: 'Official Overview of Key Victim Protection Guarantees under Tajikistan Law No. 1096',
    },
    description: {
      tg: 'Шарҳи расмӣ оид ба мафҳумҳои қонунӣ, принсипи махфият, айбдор накардани ҷабрдида ва тартиби расонидани кӯмаки ҳуқуқиву иҷтимоӣ.',
      ru: 'Официальное разъяснение правовых понятий, принципа конфиденциальности, недопустимости обвинения жертвы и порядка правовой помощи.',
      uz: 'Huquqiy tushunchalar, maxfiylik tamoyili, jabrlanuvchini ayblamaslik qoidasi hamda huquqiy va ijtimoiy yordam tartibi haqida rasmiy sharh.',
      en: 'Official legal overview covering statutory definitions, confidentiality duties, non-punishment principles, and victim assistance.',
    },
    fileName: {
      tg: 'Дастури_махсуси_Конуни_1096_муҳофизатшуда.pdf',
      ru: 'Обзор_Закона_1096_защищенный_просмотр.pdf',
      uz: 'Qonun_1096_rasmiy_qollanma_himoyalangan.pdf',
      en: 'Law_1096_Protected_Official_Digest.pdf',
    },
    hashtags: ['#1096', '#Қонун', '#Ҳимоя'],
    source:
      'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон»',
    relatedTopicId: 14,
  },
  {
    id: 'media-cc-130-1',
    publishedAt: '2020-01-02',
    publishedBy: {
      tg: 'Прокуратураи генералӣ ва ВКД Ҷумҳурии Тоҷикистон',
      ru: 'Генеральная прокуратура и МВД Республики Таджикистан',
      uz: 'Tojikiston Respublikasi Bosh prokuraturasi va IIV',
      en: 'General Prosecutor’s Office and Ministry of Internal Affairs of Tajikistan',
    },
    location: {
      tg: 'Саросари Ҷумҳурии Тоҷикистон',
      ru: 'Вся территория Республики Таджикистан',
      uz: 'Tojikiston Respublikasi bo‘ylab',
      en: 'Nationwide — Republic of Tajikistan',
    },
    title: {
      tg: 'Масъулияти ҷиноятӣ тибқи моддаи 130¹ Кодекси ҷиноятии ҶТ',
      ru: 'Уголовная ответственность по статье 130¹ Уголовного кодекса РТ',
      uz: 'TR Jinoyat kodeksi 130¹-moddasi bo‘yicha jinoiy javobgarlik',
      en: 'Criminal Liability Briefing under Article 130¹ of the Criminal Code of Tajikistan',
    },
    description: {
      tg: 'Бюллетени огоҳкунанда дар бораи ҷавобгарии қонунӣ барои ҷалб, интиқол, нигоҳдории маҷбурии шиноснома ва истисмори меҳнатӣ.',
      ru: 'Информационный бюллетень об ответственности за вербовку, перевозку, незаконное изъятие паспорта и трудовую эксплуатацию.',
      uz: 'Yollash, tashish, pasportni noqonuniy olib qo‘yish va majburiy mehnat ekspluatatsiyasi uchun qonuniy javobgarlik haqida ogohlantirish byulleteni.',
      en: 'Preventive legal briefing detailing statutory accountability for deceptive recruitment, passport confiscation, and forced labor.',
    },
    fileName: {
      tg: 'Бюллетени_моддаи_130_1_КҶ_ҶТ.pdf',
      ru: 'Бюллетень_статья_130_1_УК_РТ.pdf',
      uz: 'Jinoyat_kodeksi_130_1_byulleteni.pdf',
      en: 'Criminal_Code_Art_130_1_Briefing.pdf',
    },
    hashtags: ['#130_1', '#КҶ_ҶТ', '#Адолат'],
    source: 'Кодекси ҷиноятии Ҷумҳурии Тоҷикистон, моддаи 130¹',
    relatedTopicId: 2,
  },
  {
    id: 'media-safe-migration',
    publishedAt: '2024-03-15',
    publishedBy: {
      tg: 'Хадамоти муҳоҷирати Вазорати меҳнат, муҳоҷират ва шуғли аҳолии ҶТ',
      ru: 'Миграционная служба Министерства труда, миграции и занятости РТ',
      uz: 'TR Mehnat, migratsiya va aholi bandligi vazirligi Migratsiya xizmati',
      en: 'Migration Service under the Ministry of Labor, Migration and Employment of Tajikistan',
    },
    location: {
      tg: 'Душанбе · Суғд · Хатлон · ВМКБ',
      ru: 'Душанбе · Согд · Хатлон · ГБАО',
      uz: 'Dushanbe · So‘g‘d · Xatlon · Tog‘li Badaxshon',
      en: 'Dushanbe · Sughd · Khatlon · GBAO',
    },
    title: {
      tg: 'Роҳнамои санҷиши иҷозатномаи миёнарав ва шартномаи корӣ пеш аз сафар',
      ru: 'Памятка по проверке лицензии посредника и трудового договора перед выездом',
      uz: 'Safardan oldin vositachi litsenziyasi va mehnat shartnomasini tekshirish qo‘llanmasi',
      en: 'Pre-Departure Checklist for Verifying Agency Licenses and Written Labor Contracts',
    },
    description: {
      tg: 'Қадамҳои амалӣ барои санҷиши ширкатҳои расмии шуғл дар хориҷа, нигоҳдории нусхаи ҳуҷҷатҳо ва рад кардани қарзҳои сунъии сафар.',
      ru: 'Практические шаги по проверке лицензированных агентств занятости, сохранению копий документов и отказу от долговой кабалы.',
      uz: 'Xorijdagi litsenziyalangan ishga joylashtirish tashkilotlarini tekshirish, hujjat nusxalarini saqlash va qarz tuzog‘idan himoyalanish qadamlari.',
      en: 'Practical verification steps for checking licensed placement agencies, safeguarding personal documents, and refusing debt bondage.',
    },
    fileName: {
      tg: 'Роҳнамои_муҳоҷирати_бехатар.mp4',
      ru: 'Видеопамятка_безопасная_миграция.mp4',
      uz: 'Xavfsiz_migratsiya_videoyoriqnoma.mp4',
      en: 'Safe_Migration_Briefing_Video.mp4',
    },
    hashtags: ['#Муҳоҷират', '#Шартнома', '#Пешгирӣ'],
    source: 'Хадамоти муҳоҷирати Вазорати меҳнат, муҳоҷират ва шуғли аҳолии ҶТ',
    relatedTopicId: 12,
  },
  {
    id: 'media-digital-youth',
    publishedAt: '2025-02-10',
    publishedBy: {
      tg: 'Вазорати маориф ва илм ва ВКД Ҷумҳурии Тоҷикистон',
      ru: 'Министерство образования и науки и МВД Республики Таджикистан',
      uz: 'TR Ta’lim va fan vazirligi hamda IIV',
      en: 'Ministry of Education and Science and Ministry of Internal Affairs of Tajikistan',
    },
    location: {
      tg: 'Муассисаҳои таълимӣ ва минтақаҳои ҶТ',
      ru: 'Учебные заведения и регионы РТ',
      uz: 'Ta’lim muassasalari va hududlar',
      en: 'Educational Institutions Across Tajikistan',
    },
    title: {
      tg: 'Маводи маърифатӣ оид ба ҳимояи ҷавонон ва кӯдакон дар фазои рақамӣ',
      ru: 'Просветительский материал по защите молодёжи и детей в цифровой среде',
      uz: 'Yoshlar va bolalarni raqamli makonda firibgarlikdan himoya qilish bo‘yicha qo‘llanma',
      en: 'Educational Bulletin on Protecting Children and Youth from Online Deception',
    },
    description: {
      tg: 'Тавсияҳои расмӣ барои волидон, омӯзгорон ва хонандагон оид ба пешгирии фиреби онлайнӣ, шантаж ва ҷалби шубҳанок дар шабакаҳо.',
      ru: 'Официальные рекомендации родителям, педагогам и учащимся по профилактике онлайн-обмана, шантажа и подозрительной вербовки в сети.',
      uz: 'Ota-onalar, o‘qituvchilar va o‘quvchilar uchun onlayn firibgarlik, shantaj va shubhali yollashning oldini olish bo‘yicha rasmiy tavsiyalar.',
      en: 'Official guidance for parents, educators, and students to prevent online grooming, blackmail, and deceptive social-media recruitment.',
    },
    hashtags: ['#Кӯдакон', '#БехатарииРақамӣ', '#Ҳимоя'],
    source: 'Вазорати маориф ва илми ҶТ ва Вазорати корҳои дохилии Ҷумҳурии Тоҷикистон',
    relatedTopicId: 25,
  },
];

export function filterMediaBulletins(
  items: readonly MediaRecord[],
  language: LanguageCode,
  query: string
): MediaRecord[] {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((token) => token.replace(/^#+/, ''))
    .filter(Boolean);

  if (tokens.length === 0) {
    return [...items];
  }

  return items.filter((item) => {
    const localizedSource = getLocalizedOfficialSource(item.source, language);
    const haystack = [
      item.publishedAt,
      item.publishedBy[language],
      item.location[language],
      item.title[language],
      item.description[language],
      item.fileName?.[language] ?? '',
      item.hashtags.join(' '),
      item.source,
      localizedSource,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });
}

export interface OfficialMediaDraft {
  agencyName: string;
  agencyVerified: boolean;
  publishedAt: string;
  source: string;
  location: string;
  title: string;
  description: string;
  hashtagsRaw?: string;
  attachment?: AttachmentMetadata;
  privacyConfirmed: boolean;
}

const VALIDATION_MESSAGES: Record<
  LanguageCode,
  {
    notAuthorized: string;
    missingDate: string;
    missingSource: string;
    missingFields: string;
    privacyRequired: string;
    prohibitedAbuse: string;
    prohibitedRumor: string;
  }
> = {
  tg: {
    notAuthorized:
      'Қоидавайронкунӣ: Нашри мавод танҳо ба мақомоти ваколатдор ва кормандони расмӣ иҷозат дода мешавад. Тасдиқи ваколати расмӣ ҳатмист.',
    missingDate:
      'Қоидавайронкунӣ: Санаи дақиқи нашр (YYYY-MM-DD) ҳатмист. Маълумоти бе сана нашр намешавад.',
    missingSource:
      'Қоидавайронкунӣ: Манбаи расмии қонунгузорӣ (қонун, кодекс ё санади идоравӣ) бояд нишон дода шавад.',
    missingFields:
      'Лутфан номи идора, минтақа, сарлавҳа ва мазмуни мухтасари маводро пурра ворид кунед.',
    privacyRequired:
      'Қоидавайронкунӣ: Бояд тасдиқ намоед, ки дар мавод ном, чеҳра ё маълумоти шахсии ҷабрдида, овоза ва айбдоркунӣ вуҷуд надорад.',
    prohibitedAbuse:
      'Қоидавайронкунӣ (Ҳимояи шаъну шарафи ҷабрдида): Айбдоркунӣ, таҳқир ё паст задани ҷабрдида қатъиян манъ аст.',
    prohibitedRumor:
      'Қоидавайронкунӣ (Эътимоднокии маълумот): Овозаи тасдиқнашуда, хабари дурӯғ ё мундариҷаи воҳимаангез манъ аст. Танҳо маълумоти ором ва бо санаду манбаи расмӣ нашр кунед.',
  },
  ru: {
    notAuthorized:
      'Нарушение правила: Публикация разрешена только уполномоченным ведомствам и должностным лицам. Подтвердите статус ведомства.',
    missingDate:
      'Нарушение правила: Необходимо указать точную дату публикации (YYYY-MM-DD). Материалы без даты не допускаются.',
    missingSource:
      'Нарушение правила: Необходимо указать официальный источник (закон, кодекс или документ ведомства).',
    missingFields:
      'Пожалуйста, заполните название органа, регион, заголовок и описание материала.',
    privacyRequired:
      'Нарушение правила: Подтвердите отсутствие персональных данных, имени или лица пострадавших и недостоверных слухов.',
    prohibitedAbuse:
      'Нарушение правила (Защита достоинства пострадавших): Обвинение, унижение или оскорбление жертвы строго запрещены.',
    prohibitedRumor:
      'Нарушение правила (Достоверность сведений): Непроверенные слухи, ложные сообщения и панический контент запрещены. Используйте спокойный официальный тон.',
  },
  uz: {
    notAuthorized:
      'Qoida buzilishi: Yangi ma’lumot joylash faqat vakolatli idora va rasmiy xodimlarga beriladi. Vakolat tasdig‘i talab qilinadi.',
    missingDate:
      'Qoida buzilishi: Aniq sana (YYYY-MM-DD) ko‘rsatilishi shart. Sanasiz ma’lumot joylanmaydi.',
    missingSource:
      'Qoida buzilishi: Rasmiy manba (qonun, kodeks yoki vakolatli idora hujjati) ko‘rsatilishi shart.',
    missingFields:
      'Iltimos, idora nomi, hudud, sarlavha va qisqacha mazmunni to‘liq kiriting.',
    privacyRequired:
      'Qoida buzilishi: Jabrlanuvchining ismi, yuzi yoki shaxsiy ma’lumotlari, vahima va yolg‘on xabarlar yo‘qligini tasdiqlang.',
    prohibitedAbuse:
      'Qoida buzilishi (Jabrlanuvchi sha’nini himoya qilish): Jabrlanuvchini ayblash, kamsitish yoki haqorat qilish qat’iy taqiqlanadi.',
    prohibitedRumor:
      'Qoida buzilishi (Ishonchlilik qoidasi): Tasdiqlanmagan mish-mish, yolg‘on xabar yoki vahima kontenti taqiqlanadi. Faqat vazmin va rasmiy manbali ma’lumot kiriting.',
  },
  en: {
    notAuthorized:
      'Rule Violation: Publishing is restricted exclusively to authorized agencies and vetted officials. Official authorization attestation is required.',
    missingDate:
      'Rule Violation: An exact publication date (YYYY-MM-DD) is mandatory. Undated entries cannot be published.',
    missingSource:
      'Rule Violation: An official legal or institutional source (law, code, or agency document) is mandatory.',
    missingFields:
      'Please complete the agency name, region, title, and briefing description.',
    privacyRequired:
      'Rule Violation: Confirm that no victim identity, face, personal data, victim-blaming, or unverified rumor is included.',
    prohibitedAbuse:
      'Rule Violation (Victim Dignity Protection): Victim-blaming, humiliation, or abusive slurs are strictly prohibited.',
    prohibitedRumor:
      'Rule Violation (Information Integrity): Unverified rumors, false claims, or panic/shock content are prohibited. Publish only calm, verified official guidance.',
  },
};

const PROHIBITED_ABUSE_PATTERNS: readonly RegExp[] = [
  /аҳмақ|фоҳиша|худаш гунаҳкор|худаш айбдор/i,
  /дурак|идиот|шлюха|сама виновата|сам виноват/i,
  /ahmoq|axmoq|o['‘’]zi aybdor|jabrlanuvchi aybdor/i,
  /blame the victim|victim['’]s fault|slut|idiot/i,
];

const PROHIBITED_RUMOR_PATTERNS: readonly RegExp[] = [
  /овоза|бе манбаъ|шояд дурӯғ|воҳима/i,
  /непроверенный слух|фейк|сенсация без источника/i,
  /tasdiqlanmagan mish-mish|mish-mish|yolg['‘’]on xabar|vahima/i,
  /unverified rumor|fake news|clickbait shock/i,
];

export function detectProhibitedDraftContent(
  text: string
): 'abuse' | 'rumor' | null {
  if (PROHIBITED_ABUSE_PATTERNS.some((rx) => rx.test(text))) {
    return 'abuse';
  }
  if (PROHIBITED_RUMOR_PATTERNS.some((rx) => rx.test(text))) {
    return 'rumor';
  }
  return null;
}

export function validateOfficialMediaDraft(
  draft: OfficialMediaDraft,
  language: LanguageCode = 'tg'
): {ok: true} | {ok: false; reason: string} {
  const msg = VALIDATION_MESSAGES[language];
  if (!draft.agencyVerified) {
    return {ok: false, reason: msg.notAuthorized};
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.publishedAt.trim())) {
    return {ok: false, reason: msg.missingDate};
  }
  if (draft.source.trim().length < 6) {
    return {ok: false, reason: msg.missingSource};
  }
  if (
    draft.agencyName.trim().length < 3 ||
    draft.location.trim().length < 2 ||
    draft.title.trim().length < 6 ||
    draft.description.trim().length < 12
  ) {
    return {ok: false, reason: msg.missingFields};
  }
  if (!draft.privacyConfirmed) {
    return {ok: false, reason: msg.privacyRequired};
  }
  const combinedText = `${draft.title} ${draft.description} ${draft.hashtagsRaw ?? ''}`;
  const violation = detectProhibitedDraftContent(combinedText);
  if (violation === 'abuse') {
    return {ok: false, reason: msg.prohibitedAbuse};
  }
  if (violation === 'rumor') {
    return {ok: false, reason: msg.prohibitedRumor};
  }
  return {ok: true};
}

export function createOfficialMediaRecord(
  draft: OfficialMediaDraft
): MediaRecord {
  const agency = draft.agencyName.trim();
  const location = draft.location.trim();
  const title = draft.title.trim();
  const description = draft.description.trim();
  const parsedTags = (draft.hashtagsRaw ?? '')
    .split(/[\s,]+/)
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => (t.startsWith('#') ? t : `#${t}`));

  const hashtags =
    parsedTags.length > 0 ? parsedTags.slice(0, 6) : ['#Ҳимоя', '#Расмӣ'];

  const attachmentName = draft.attachment?.name.trim();

  return {
    id: `media-official-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    publishedAt: draft.publishedAt.trim(),
    publishedBy: {tg: agency, ru: agency, uz: agency, en: agency},
    location: {tg: location, ru: location, uz: location, en: location},
    title: {tg: title, ru: title, uz: title, en: title},
    description: {
      tg: description,
      ru: description,
      uz: description,
      en: description,
    },
    fileName: attachmentName
      ? {
          tg: attachmentName,
          ru: attachmentName,
          uz: attachmentName,
          en: attachmentName,
        }
      : undefined,
    attachmentMime: draft.attachment?.type || undefined,
    attachmentSize: draft.attachment?.size,
    attachmentPreviewUrl: draft.attachment?.previewUrl,
    hashtags,
    source: draft.source.trim(),
  };
}

