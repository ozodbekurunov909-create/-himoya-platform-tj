import type {
  EmergencyContactSlot,
  LanguageCode,
  LegalHighlight,
  PreventionPillar,
} from '../types/domain';

const PREVENTION_PILLARS_BY_LANG: Record<
  LanguageCode,
  readonly PreventionPillar[]
> = {
  tg: [
    {
      id: 'contract-verification',
      indexLabel: '01',
      title: 'Санҷиши пешакии шартномаи корӣ ва ширкати миёнарав',
      summary:
        'Пеш аз сафар ба хориҷа ё оғози кори нав, мавҷудияти иҷозатномаи расмии ширкат ва шартномаи хаттии бо забони фаҳмо тартибдодашударо тафтиш намоед.',
      guidancePoint:
        'Шиноснома ва ҳуҷҷатҳои шахсии худро ҳеҷ гоҳ ба каси бегона ё корфармо барои нигоҳдорӣ насупоред.',
      citation: {
        sourceName: 'Дастури пешгирикунандаи «ҲИМОЯ»',
        documentTitle: 'Меъёрҳои бехатарии муҳоҷирати меҳнатӣ',
        effectiveDate: '13.12.2026 · Таҳрири расмӣ',
        verificationState: 'official-reference',
      },
    },
    {
      id: 'warning-signs',
      indexLabel: '02',
      title: 'Шинохти нишонаҳои хатар ва фиреби рақамӣ',
      summary:
        'Ваъдаҳои маоши ғайриоддӣ баланд бидуни ихтисос, махфӣ нигоҳ доштани суроғаи кор, маҳдуд кардани алоқа бо оила ва фишори қарзӣ нишонаҳои ҷиддии хатар мебошанд.',
      guidancePoint:
        'Ҳангоми шубҳа, пеш аз қабули қарор бо наздикон ё мақомоти ваколатдор машварат кунед.',
      citation: {
        sourceName: 'Маълумотномаи огоҳсозии миллӣ',
        documentTitle: 'Аломатҳои асосии савдои одамон',
        effectiveDate: '13.12.2026 · Таҳрири расмӣ',
        verificationState: 'official-reference',
      },
    },
    {
      id: 'victim-dignity',
      indexLabel: '03',
      title: 'Ҳифзи шаъну шараф ва махфияти ҷабрдидагон',
      summary:
        'Ҷабрдидаи савдои одамон ҳуқуқ ба ҳимояи ҳуқуқӣ, равонӣ, тиббӣ ва ҳифзи пурраи маълумоти шахсӣ дорад. Айбдоркунии ҷабрдида ё ошкор сохтани шахсияти ӯ манъ аст.',
      guidancePoint:
        'Муроҷиат барои кӯмак ҳуқуқи қонунии ҳар як шаҳрванд буда, махфияти шахсӣ бояд риоя гардад.',
      citation: {
        sourceName: 'Принсипҳои ҳифзи ҳуқуқӣ',
        documentTitle: 'Стандартҳои муносибати бехатар бо ҷабрдидагон',
        effectiveDate: '13.12.2026 · Таҳрири расмӣ',
        verificationState: 'official-reference',
      },
    },
  ],
  ru: [
    {
      id: 'contract-verification',
      indexLabel: '01',
      title: 'Предварительная проверка трудового договора и посредника',
      summary:
        'Перед поездкой или началом новой работы проверьте официальную лицензию агентства и потребуйте письменный трудовой договор на понятном вам языке.',
      guidancePoint:
        'Никогда не передавайте паспорт и личные документы посторонним лицам или работодателю на хранение.',
      citation: {
        sourceName: 'Профилактическое руководство «ҲИМОЯ»',
        documentTitle: 'Стандарты безопасной трудовой миграции',
        effectiveDate: '13.12.2026 · Официальная редакция',
        verificationState: 'official-reference',
      },
    },
    {
      id: 'warning-signs',
      indexLabel: '02',
      title: 'Распознавание признаков риска и цифрового обмана',
      summary:
        'Необычно высокая оплата без квалификации, сокрытие адреса работы, ограничение связи с семьёй и долговое давление — серьёзные сигналы опасности.',
      guidancePoint:
        'При малейших сомнениях посоветуйтесь с близкими и обратитесь в уполномоченные органы до принятия решения.',
      citation: {
        sourceName: 'Национальный справочник профилактики',
        documentTitle: 'Основные признаки торговли людьми',
        effectiveDate: '13.12.2026 · Официальная редакция',
        verificationState: 'official-reference',
      },
    },
    {
      id: 'victim-dignity',
      indexLabel: '03',
      title: 'Защита достоинства и конфиденциальности пострадавших',
      summary:
        'Пострадавший от торговли людьми имеет право на правовую, психологическую и медицинскую защиту, а также полную конфиденциальность. Обвинение жертвы недопустимо.',
      guidancePoint:
        'Обращение за помощью — законное право каждого гражданина при обязательном сохранении тайны личности.',
      citation: {
        sourceName: 'Принципы правовой защиты',
        documentTitle: 'Стандарты безопасной поддержки пострадавших',
        effectiveDate: '13.12.2026 · Официальная редакция',
        verificationState: 'official-reference',
      },
    },
  ],
  uz: [
    {
      id: 'contract-verification',
      indexLabel: '01',
      title: 'Mehnat shartnomasi va vositachi kompaniyani oldindan tekshirish',
      summary:
        'Safarga chiqish yoki yangi ish boshlashdan avval vositachining rasmiy litsenziyasini hamda tushunarli tilda tuzilgan yozma mehnat shartnomasini tekshiring.',
      guidancePoint:
        'Pasportingiz va shaxsiy hujjatlaringizni hech qachon begonalarga yoki ish beruvchiga saqlash uchun bermang.',
      citation: {
        sourceName: '«ҲИМОЯ» profilaktika qo‘llanmasi',
        documentTitle: 'Xavfsiz mehnat migratsiyasi mezonlari',
        effectiveDate: '13.12.2026 · Rasmiy tahrir',
        verificationState: 'official-reference',
      },
    },
    {
      id: 'warning-signs',
      indexLabel: '02',
      title: 'Xavf belgilari va raqamli firibgarlikni aniqlash',
      summary:
        'Malakasiz haddan tashqari katta maosh va’dalari, ish manzilini yashirish, oila bilan aloqani cheklash va qarz bosimi jiddiy xavf belgilaridir.',
      guidancePoint:
        'Shubha tug‘ilganda qaror qabul qilishdan oldin yaqinlaringiz va vakolatli idoralar bilan maslahatlashing.',
      citation: {
        sourceName: 'Milliy ogohlantirish ma’lumotnomasi',
        documentTitle: 'Odam savdosining asosiy belgilari',
        effectiveDate: '13.12.2026 · Rasmiy tahrir',
        verificationState: 'official-reference',
      },
    },
    {
      id: 'victim-dignity',
      indexLabel: '03',
      title: 'Jabrlanuvchilar sha’ni va maxfiyligini himoya qilish',
      summary:
        'Odam savdosidan jabrlangan shaxs huquqiy, psixologik, tibbiy yordam va shaxsiy ma’lumotlarining to‘liq maxfiyligiga haqli. Jabrlanuvchini ayblash taqiqlanadi.',
      guidancePoint:
        'Yordam so‘rash har bir fuqaroning qonuniy huquqi bo‘lib, shaxsiy maxfiylik qat’iy saqlanishi lozim.',
      citation: {
        sourceName: 'Huquqiy himoya tamoyillari',
        documentTitle: 'Jabrlanuvchilar bilan xavfsiz ishlash standartlari',
        effectiveDate: '13.12.2026 · Rasmiy tahrir',
        verificationState: 'official-reference',
      },
    },
  ],
  en: [
    {
      id: 'contract-verification',
      indexLabel: '01',
      title: 'Verify Employment Contracts & Intermediaries in Advance',
      summary:
        'Before traveling or starting new work, verify the official licensing of any recruitment agency and secure a written contract in a language you fully understand.',
      guidancePoint:
        'Never surrender your passport or personal identity documents to strangers or an employer for safekeeping.',
      citation: {
        sourceName: 'ҲИМОЯ Prevention Guide',
        documentTitle: 'Safe Labor Migration Standards',
        effectiveDate: '13.12.2026 · Official Edition',
        verificationState: 'official-reference',
      },
    },
    {
      id: 'warning-signs',
      indexLabel: '02',
      title: 'Recognize Red Flags & Digital Recruitment Deception',
      summary:
        'Unusually high pay without qualifications, concealed workplace addresses, restricted family contact, and debt bondage are critical warning signs.',
      guidancePoint:
        'Whenever doubts arise, consult family members or competent state authorities before making commitments.',
      citation: {
        sourceName: 'National Prevention Briefing',
        documentTitle: 'Core Indicators of Human Trafficking',
        effectiveDate: '13.12.2026 · Official Edition',
        verificationState: 'official-reference',
      },
    },
    {
      id: 'victim-dignity',
      indexLabel: '03',
      title: 'Protect Victim Dignity & Confidentiality',
      summary:
        'Victims of trafficking have the right to legal, psychological, medical care, and strict confidentiality. Victim-blaming or exposing identity is strictly prohibited.',
      guidancePoint:
        'Seeking institutional assistance is every citizen’s legal right, with personal privacy protected.',
      citation: {
        sourceName: 'Legal Protection Principles',
        documentTitle: 'Safe Victim Support Standards',
        effectiveDate: '13.12.2026 · Official Edition',
        verificationState: 'official-reference',
      },
    },
  ],
};

const LEGAL_HIGHLIGHTS_BY_LANG: Record<LanguageCode, readonly LegalHighlight[]> =
  {
    tg: [
      {
        id: 'law-anti-trafficking',
        title: 'Қонуни асосии соҳавӣ оид ба муқовимат ба савдои одамон',
        articleCode: 'Қонуни Ҷумҳурии Тоҷикистон № 1096',
        summary:
          'Асосҳои ҳуқуқӣ, ташкилӣ ва иҷтимоии пешгирии савдои одамон, мутобиқсозии байниидоравӣ ва расонидани кӯмаки маҷмӯӣ ба қурбониёни савдои одамонро муайян мекунад.',
        citation: {
          sourceName: 'Қонунгузории Ҷумҳурии Тоҷикистон',
          documentTitle:
            'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон»',
          effectiveDate: '13.12.2026 · Манбаи расмӣ',
          verificationState: 'official-reference',
        },
      },
      {
        id: 'criminal-code-130-1',
        title: 'Масъулияти ҷиноятӣ барои савдои одамон',
        articleCode: 'Моддаи 130¹ КҶ ҶТ',
        summary:
          'Хариду фурӯши одамон, ҷалб, интиқол, супурдан, пинҳон кардан ё қабул кардани шахс бо мақсади истисмор тибқи қонунгузории ҷиноятии Ҷумҳурии Тоҷикистон ҷинояти вазнин эътироф мегардад.',
        citation: {
          sourceName: 'Кодекси ҷиноятии Ҷумҳурии Тоҷикистон',
          documentTitle: 'Моддаи 130¹ — Савдои одамон',
          effectiveDate: '13.12.2026 · Манбаи расмӣ',
          verificationState: 'official-reference',
        },
      },
    ],
    ru: [
      {
        id: 'law-anti-trafficking',
        title: 'Базовый закон о противодействии торговле людьми',
        articleCode: 'Закон Республики Таджикистан № 1096',
        summary:
          'Определяет правовые, организационные и социальные основы профилактики торговли людьми, межведомственной координации и оказания комплексной помощи пострадавшим.',
        citation: {
          sourceName: 'Законодательство Республики Таджикистан',
          documentTitle:
            'Закон РТ № 1096 «О противодействии торговле людьми и оказании помощи жертвам торговли людьми»',
          effectiveDate: '13.12.2026 · Официальный источник',
          verificationState: 'official-reference',
        },
      },
      {
        id: 'criminal-code-130-1',
        title: 'Уголовная ответственность за торговлю людьми',
        articleCode: 'Статья 130¹ УК РТ',
        summary:
          'Купля-продажа людей, вербовка, перевозка, передача, укрывательство или получение лица в целях эксплуатации признаётся тяжким преступлением по УК Республики Таджикистан.',
        citation: {
          sourceName: 'Уголовный кодекс Республики Таджикистан',
          documentTitle: 'Статья 130¹ — Торговля людьми',
          effectiveDate: '13.12.2026 · Официальный источник',
          verificationState: 'official-reference',
        },
      },
    ],
    uz: [
      {
        id: 'law-anti-trafficking',
        title: 'Odam savdosiga qarshi kurashish to‘g‘risidagi asosiy qonun',
        articleCode: 'Tojikiston Respublikasining 1096-sonli Qonuni',
        summary:
          'Odam savdosining oldini olish, idoralararo muvofiqlashtirish hamda odam savdosi qurbonlariga kompleks yordam ko‘rsatishning huquqiy, tashkiliy va ijtimoiy asoslarini belgilaydi.',
        citation: {
          sourceName: 'Tojikiston Respublikasi qonunchiligi',
          documentTitle:
            'TR Qonuni № 1096 «Odam savdosiga qarshi kurashish va odam savdosi qurbonlariga yordam ko‘rsatish to‘g‘risida»',
          effectiveDate: '13.12.2026 · Rasmiy manba',
          verificationState: 'official-reference',
        },
      },
      {
        id: 'criminal-code-130-1',
        title: 'Odam savdosi uchun jinoiy javobgarlik',
        articleCode: 'TR JK 130¹-moddasi',
        summary:
          'Ekspluatatsiya maqsadida odamlarni sotib olish, sotish, yollash, tashish, topshirish, yashirish yoki qabul qilish Tojikiston Respublikasi Jinoyat kodeksiga ko‘ra og‘ir jinoyat hisoblanadi.',
        citation: {
          sourceName: 'Tojikiston Respublikasi Jinoyat kodeksi',
          documentTitle: '130¹-modda — Odam savdosi',
          effectiveDate: '13.12.2026 · Rasmiy manba',
          verificationState: 'official-reference',
        },
      },
    ],
    en: [
      {
        id: 'law-anti-trafficking',
        title: 'Primary Statute on Combating Human Trafficking',
        articleCode: 'Law of the Republic of Tajikistan No. 1096',
        summary:
          'Establishes the legal, institutional, and social framework for trafficking prevention, interdepartmental coordination, and comprehensive assistance to trafficking victims.',
        citation: {
          sourceName: 'Legislation of the Republic of Tajikistan',
          documentTitle:
            'Law No. 1096 “On Combating Human Trafficking and Providing Assistance to Victims of Human Trafficking”',
          effectiveDate: '13.12.2026 · Official Source',
          verificationState: 'official-reference',
        },
      },
      {
        id: 'criminal-code-130-1',
        title: 'Criminal Liability for Human Trafficking',
        articleCode: 'Criminal Code Art. 130¹',
        summary:
          'Buying, selling, recruiting, transporting, transferring, harboring, or receiving a person for exploitation constitutes a serious felony under the Criminal Code of Tajikistan.',
        citation: {
          sourceName: 'Criminal Code of the Republic of Tajikistan',
          documentTitle: 'Article 130¹ — Human Trafficking',
          effectiveDate: '13.12.2026 · Official Source',
          verificationState: 'official-reference',
        },
      },
    ],
  };

const EMERGENCY_CONTACT_SLOTS_BY_LANG: Record<
  LanguageCode,
  readonly EmergencyContactSlot[]
> = {
  tg: [
    {
      id: 'mia-tj',
      institution: 'Вазорати корҳои дохилии Ҷумҳурии Тоҷикистон',
      roleDescription:
        'Қабули арзу шикоят, вокуниши фаврӣ ба таҳдидҳо ва пешгирии ҷиноятҳои марбут ба савдои одамон.',
      phoneDisplay:
        'Рақами расмии тасдиқшаванда (пеш аз нашр ворид карда мешавад)',
      availability: 'Мақомоти салоҳиятдори давлатӣ',
      isVerifiedNumber: false,
    },
    {
      id: 'interdepartmental-commission',
      institution:
        'Комиссияи байниидоравӣ оид ба муқовимат ба савдои одамон',
      roleDescription:
        'Ҳамоҳангсозии чорабиниҳои миллӣ оид ба пешгирӣ ва расонидани кӯмак ба ҷабрдидагон.',
      phoneDisplay:
        'Рақами расмии тасдиқшаванда (пеш аз нашр ворид карда мешавад)',
      availability: 'Ниҳоди ҳамоҳангсози миллӣ',
      isVerifiedNumber: false,
    },
    {
      id: 'ombudsman-tj',
      institution:
        'Ваколатдор оид ба ҳуқуқи инсон дар Ҷумҳурии Тоҷикистон',
      roleDescription:
        'Баррасии муроҷиатҳо оид ба поймолшавии ҳуқуқ ва мусоидат ба барқарорсозии ҳуқуқҳои шаҳрвандон.',
      phoneDisplay:
        'Рақами расмии тасдиқшаванда (пеш аз нашр ворид карда мешавад)',
      availability: 'Мақоми ҳифзи ҳуқуқи инсон',
      isVerifiedNumber: false,
    },
  ],
  ru: [
    {
      id: 'mia-tj',
      institution: 'Министерство внутренних дел Республики Таджикистан',
      roleDescription:
        'Приём обращений и заявлений, оперативное реагирование на угрозы и пресечение преступлений, связанных с торговлей людьми.',
      phoneDisplay:
        'Официальный подтверждаемый номер (вносится после ведомственной верификации)',
      availability: 'Уполномоченный государственный орган',
      isVerifiedNumber: false,
    },
    {
      id: 'interdepartmental-commission',
      institution:
        'Межведомственная комиссия по противодействию торговле людьми',
      roleDescription:
        'Координация национальных мер профилактики и организации комплексной помощи пострадавшим.',
      phoneDisplay:
        'Официальный подтверждаемый номер (вносится после ведомственной верификации)',
      availability: 'Национальный координационный орган',
      isVerifiedNumber: false,
    },
    {
      id: 'ombudsman-tj',
      institution: 'Уполномоченный по правам человека в Республике Таджикистан',
      roleDescription:
        'Рассмотрение обращений о нарушении прав человека и содействие восстановлению законных прав граждан.',
      phoneDisplay:
        'Официальный подтверждаемый номер (вносится после ведомственной верификации)',
      availability: 'Правозащитный государственный институт',
      isVerifiedNumber: false,
    },
  ],
  uz: [
    {
      id: 'mia-tj',
      institution: 'Tojikiston Respublikasi Ichki ishlar vazirligi',
      roleDescription:
        'Murojaat va arizalarni qabul qilish, tahdidlarga tezkor javob berish hamda odam savdosi bilan bog‘liq jinoyatlarning oldini olish.',
      phoneDisplay:
        'Rasmiy tasdiqlanadigan raqam (idoralar tasdig‘idan so‘ng kiritiladi)',
      availability: 'Vakolatli davlat organi',
      isVerifiedNumber: false,
    },
    {
      id: 'interdepartmental-commission',
      institution: 'Odam savdosiga qarshi kurashish bo‘yicha idoralararo komissiya',
      roleDescription:
        'Profilaktika bo‘yicha milliy tadbirlarni muvofiqlashtirish va jabrlanuvchilarga yordam ko‘rsatishni tashkil etish.',
      phoneDisplay:
        'Rasmiy tasdiqlanadigan raqam (idoralar tasdig‘idan so‘ng kiritiladi)',
      availability: 'Milliy muvofiqlashtiruvchi organ',
      isVerifiedNumber: false,
    },
    {
      id: 'ombudsman-tj',
      institution:
        'Tojikiston Respublikasida Inson huquqlari bo‘yicha vakil (Ombudsman)',
      roleDescription:
        'Inson huquqlari buzilishi bo‘yicha murojaatlarni ko‘rib chiqish va fuqarolarning qonuniy huquqlarini tiklashga ko‘maklashish.',
      phoneDisplay:
        'Rasmiy tasdiqlanadigan raqam (idoralar tasdig‘idan so‘ng kiritiladi)',
      availability: 'Inson huquqlarini himoya qilish organi',
      isVerifiedNumber: false,
    },
  ],
  en: [
    {
      id: 'mia-tj',
      institution: 'Ministry of Internal Affairs of the Republic of Tajikistan',
      roleDescription:
        'Receiving complaints and reports, urgent response to threats, and prevention of human trafficking offenses.',
      phoneDisplay:
        'Pending official verified hotline number (added upon institutional confirmation)',
      availability: 'Competent State Authority',
      isVerifiedNumber: false,
    },
    {
      id: 'interdepartmental-commission',
      institution: 'Interdepartmental Commission on Combating Human Trafficking',
      roleDescription:
        'Coordinating national prevention programs and multidisciplinary assistance for trafficking survivors.',
      phoneDisplay:
        'Pending official verified hotline number (added upon institutional confirmation)',
      availability: 'National Coordinating Body',
      isVerifiedNumber: false,
    },
    {
      id: 'ombudsman-tj',
      institution: 'Human Rights Ombudsman of the Republic of Tajikistan',
      roleDescription:
        'Reviewing human rights violation petitions and assisting citizens in restoring their lawful rights.',
      phoneDisplay:
        'Pending official verified hotline number (added upon institutional confirmation)',
      availability: 'National Human Rights Institution',
      isVerifiedNumber: false,
    },
  ],
};

export function getPreventionPillars(
  language: LanguageCode
): readonly PreventionPillar[] {
  return PREVENTION_PILLARS_BY_LANG[language];
}

export function getLegalHighlights(
  language: LanguageCode
): readonly LegalHighlight[] {
  return LEGAL_HIGHLIGHTS_BY_LANG[language];
}

export function getEmergencyContactSlots(
  language: LanguageCode
): readonly EmergencyContactSlot[] {
  return EMERGENCY_CONTACT_SLOTS_BY_LANG[language];
}

export const PREVENTION_PILLARS: readonly PreventionPillar[] =
  PREVENTION_PILLARS_BY_LANG.tg;

export const LEGAL_HIGHLIGHTS: readonly LegalHighlight[] =
  LEGAL_HIGHLIGHTS_BY_LANG.tg;

export const EMERGENCY_CONTACT_SLOTS: readonly EmergencyContactSlot[] =
  EMERGENCY_CONTACT_SLOTS_BY_LANG.tg;
