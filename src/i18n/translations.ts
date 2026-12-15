import type {ActiveModuleId, LanguageCode} from '../types/domain';

export interface ConfirmModalDictionary {
  title: string;
  subtitle: string;
  closeAriaLabel: string;
  paragraph1: string;
  paragraph2: string;
  callout: string;
  closeButton: string;
  goToSosButton: string;
}

export interface UiDictionary {
  brandTitle: string;
  brandSubtitle: string;
  countryLabel: string;
  skipToContent: string;
  homeLink: string;
  homeNavShort: string;
  navAriaLabel: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  languageSelectorLabel: string;
  sosHeaderButton: string;
  backToHome: string;
  searchPlaceholder: string;
  searchAriaLabel: string;
  clearSearchLabel: string;
  allTopicsFilter: string;
  resultsCountLabel: string;
  noResultsLabel: string;
  publishedDateLabel: string;
  officialSourceLabel: string;
  warningSignsTitle: string;
  practicalTipsTitle: string;
  infographicTitle: string;
  videoPlayerTitle: string;
  protectionNoticeTitle: string;
  protectionRuleDefault: string;
  protectionRuleTriggered: string;
  playLabel: string;
  pauseLabel: string;
  nextSlideLabel: string;
  prevSlideLabel: string;
  downloadBlockedLabel: string;
  shareBlockedLabel: string;
  languageNames: Record<LanguageCode, string>;
  navLabels: Record<ActiveModuleId, string>;
  moduleTitles: Record<ActiveModuleId, string>;
  moduleCardTaglines: Record<ActiveModuleId, string>;
  openCardButton: string;
  themeLabel: string;
  lightLabel: string;
  darkLabel: string;
  fontSizeLabel: string;
  standardLabel: string;
  largeLabel: string;
  resetPrefsLabel: string;
  quickExitLabel: string;
  footerSectionsTitle: string;
  footerAccessibilityTitle: string;
  footerMission: string;
  footerGovernance: string;
  footerSlogan: string;
  footerCopyright: string;
  hero: {
    sloganLine1: string;
    sloganLine2: string;
    badgeSlogan: string;
    ctaMore: string;
    ctaSos: string;
    emblemAlt: string;
  };
  homeSections: {
    mainSectionsTitle: string;
    mainSectionsSubtitle: string;
    importantTitle: string;
    importantPoints: readonly string[];
    importantLink: string;
    warningTitle: string;
    warningSubtitle: string;
    warningPoints: readonly string[];
    warningLink: string;
    contactTitle: string;
    contactDescription: string;
    contactButton: string;
  };
  breadcrumbs: {
    ariaLabel: string;
    home: string;
    topicPrefix: string;
  };
  confirmModal: ConfirmModalDictionary;
}

export const UI_TRANSLATIONS: Record<LanguageCode, UiDictionary> = {
  tg: {
    brandTitle: 'ҲИМОЯ',
    brandSubtitle: 'БАР ЗИДДИ САВДОИ ОДАМОН',
    countryLabel: 'Ҷумҳурии Тоҷикистон · Платформаи миллии ҳифз ва огоҳӣ',
    skipToContent: 'Гузаштан ба мундариҷаи асосӣ',
    homeLink: 'Саҳифаи асосӣ',
    homeNavShort: 'Асосӣ',
    navAriaLabel: 'Навигатсияи асосӣ',
    menuOpenLabel: 'Кушодани менюи мобилӣ',
    menuCloseLabel: 'Пӯшидани менюи мобилӣ',
    languageSelectorLabel: 'Интихоби забон',
    sosHeaderButton: 'Алоқаи фаврӣ',
    backToHome: 'Бозгашт ба саҳифаи асосӣ',
    searchPlaceholder: 'Ҷустуҷӯи мавзӯъ, қонун, мақоми расмӣ ё #тег...',
    searchAriaLabel: 'Ҷустуҷӯ',
    clearSearchLabel: 'Тоза кардани ҷустуҷӯ',
    allTopicsFilter: 'Ҳамаи мавзӯъҳо',
    resultsCountLabel: 'Мавзӯъҳои дастрас',
    noResultsLabel: 'Мувофиқи дархости шумо мавзӯъ ёфт нашуд.',
    publishedDateLabel: 'Санаи нашр',
    officialSourceLabel: 'Манбаи расмӣ',
    warningSignsTitle: 'Аломатҳои огоҳкунанда',
    practicalTipsTitle: 'Тавсияҳои амалӣ',
    infographicTitle: 'Инфографикаи профилактикӣ',
    videoPlayerTitle: 'Дастури видеоии муҳофизатшуда',
    protectionNoticeTitle: 'Ҳифзи муаллифӣ ва махфият',
    protectionRuleDefault:
      'Дар веб-браузер зеркашии мустақим, нусхагирӣ ва мубодила маҳдуд карда шудааст (скриншоти системавӣ танҳо дар барномаи Android тавассути FLAG_SECURE блок мешавад).',
    protectionRuleTriggered:
      'Огоҳӣ: Ин амал (боргирӣ, мубодила ё нусхабардорӣ) барои ҳифзи махфияти ҷабрдидагон ва риояи ҳуқуқи муаллиф манъ шудааст.',
    playLabel: 'Пахш кардан',
    pauseLabel: 'Таваққуф',
    nextSlideLabel: 'Қисми баъдӣ',
    prevSlideLabel: 'Қисми қаблӣ',
    downloadBlockedLabel: 'Боргирӣ маҳдуд аст',
    shareBlockedLabel: 'Мубодила маҳдуд аст',
    languageNames: {
      tg: 'Тоҷикӣ',
      ru: 'Русский',
      uz: 'O‘zbekcha',
      en: 'English',
    },
    navLabels: {
      awareness: 'Огоҳӣ ва Пешгирӣ',
      legal: 'Базаи Ҳуқуқӣ',
      sos: 'Алоқа & SOS',
      quiz: 'Санҷиш',
      settings: 'Танзимот',
    },
    moduleTitles: {
      awareness: 'ОГОҲӢ ВА ПЕШГИРӢ',
      legal: 'БАЗАИ ҲУҚУҚӢ',
      sos: 'АЛОҚА ВА SOS',
      quiz: 'САНҶИШ',
      settings: 'ТАНЗИМОТ',
    },
    moduleCardTaglines: {
      awareness: 'Маълумот ва тавсияҳо барои пешгирии хатарҳо',
      legal: 'Қонунгузорӣ ва ҳуқуқҳои шаҳрвандон',
      sos: 'Мақомоти расмӣ ва ёрии фаврӣ',
      quiz: 'Санҷиши дониш ва саволномаҳо',
      settings: 'Танзимоти барнома ва дастрасӣ',
    },
    openCardButton: 'Боз кардан',
    themeLabel: 'Намуди экран',
    lightLabel: 'Равшан',
    darkLabel: 'Торик',
    fontSizeLabel: 'Андозаи матн',
    standardLabel: 'Стандартӣ',
    largeLabel: 'Калон',
    resetPrefsLabel: 'Барқарорсозии танзимоти аввала',
    quickExitLabel: 'Баромади фаврӣ',
    footerSectionsTitle: 'Бахшҳои платформа',
    footerAccessibilityTitle: 'Дастрасӣ ва бехатарӣ',
    footerMission:
      'Платформаи миллии рақамии маърифатӣ, пешгирикунанда ва иттилооти ҳуқуқӣ барои баланд бардоштани огоҳии шаҳрвандон, шинохти хатарҳо ва дастрасии бехатар ба кӯмаки расмӣ.',
    footerGovernance:
      'Интишори мавод, санадҳо ва рақамҳои тамос танҳо дар асоси манбаъҳои расмии Ҷумҳурии Тоҷикистон анҷом мешавад. Платформа ба таври худкор паёми SOS намефиристад ва маълумоти шахсиро ҷамъоварӣ намекунад.',
    footerSlogan: 'Инсон қадри баланд аст. Ҳимояи ӯ — вазифаи мост.',
    footerCopyright: '© 2026 ҲИМОЯ — Ҷумҳурии Тоҷикистон. Ҳамаи ҳуқуқҳо ҳифз шудаанд.',
    hero: {
      sloganLine1: 'Инсон қадрини ҳимоя кунем.',
      sloganLine2: 'Огоҳ бошем, пешгирӣ кунем, адолатро таъмин намоем.',
      badgeSlogan: 'Ҳамеша дар паҳлӯи инсон!',
      ctaMore: 'Маълумоти бештар',
      ctaSos: 'Ёрии фаврӣ (SOS)',
      emblemAlt: 'Нишони расмии платформаи миллии «ҲИМОЯ»',
    },
    homeSections: {
      mainSectionsTitle: 'Бахшҳои асосӣ',
      mainSectionsSubtitle: 'Барои пешгирии савдои одамон ва ҳифзи ҳуқуқи инсон',
      importantTitle: 'Маълумоти муҳим',
      importantPoints: [
        'Савдои одамон — ҷинояти вазнин аст!',
        'Ҳар шахс ҳуқуқи озодона зиндагӣ кардан дорад',
        'Дар ҳолати хатар, фавран ба ёрии расмӣ муроҷиат кунед',
      ],
      importantLink: 'Бештар хонед',
      warningTitle: 'Эҳтиёт бошед!',
      warningSubtitle: 'Аломатҳои асосии савдои одамон:',
      warningPoints: [
        'Истифодаи зӯроварӣ ва таҳдид',
        'Маҷбур кардани кор ё хизмат',
        'Маҳдуд кардани озодӣ ва гирифтани шиноснома',
      ],
      warningLink: 'Маълумоти бештар',
      contactTitle: 'Тамос бо мо',
      contactDescription:
        'Барои кӯмак, машварати ҳуқуқӣ ва омодасозии муроҷиати бехатар ба бахши расмӣ ворид шавед',
      contactButton: 'Боз кардан',
    },
    breadcrumbs: {
      ariaLabel: 'Роҳнамои саҳифа',
      home: 'Асосӣ',
      topicPrefix: 'Мавзӯи №',
    },
    confirmModal: {
      title: 'Қоидаи бехатарии алоқаи фаврӣ (SOS)',
      subtitle: 'Огоҳии шаффоф ва тасдиқи ҳатмии корбар',
      closeAriaLabel: 'Пӯшидани равзанаи огоҳӣ',
      paragraph1:
        'Барои амнияти шумо, платформаи «ҲИМОЯ» ҳеҷ гоҳ ба таври худкор паём ё занги SOS ирсол намекунад ва ирсоли қалбакиро нишон намедиҳад.',
      paragraph2:
        'Рақамҳои тамос дар бахши «Алоқа ва SOS» то ворид шудани тасдиқи расмии ниҳодҳои дахлдори Ҷумҳурии Тоҷикистон бо нишони махсуси шаффоф қайд шудаанд.',
      callout:
        'Агар шумо дар хатари фаврӣ қарор дошта бошед, бо имконоти дастраси мақомоти ҳифзи ҳуқуқ ё хадамоти ёрии таъҷилӣ мустақиман дар тамос шавед ва ҳангоми зарурӣ аз тугмаи «Баромади фаврӣ» истифода баред.',
      closeButton: 'Пӯшидан',
      goToSosButton: 'Гузариш ба АЛОҚА ВА SOS',
    },
  },
  ru: {
    brandTitle: 'ҲИМОЯ',
    brandSubtitle: 'ПРОТИВ ТОРГОВЛИ ЛЮДЬМИ',
    countryLabel: 'Республика Таджикистан · Национальная платформа защиты',
    skipToContent: 'Перейти к основному содержанию',
    homeLink: 'Главная страница',
    homeNavShort: 'Главная',
    navAriaLabel: 'Основная навигация',
    menuOpenLabel: 'Открыть мобильное меню',
    menuCloseLabel: 'Закрыть мобильное меню',
    languageSelectorLabel: 'Выбор языка',
    sosHeaderButton: 'Экстренная связь',
    backToHome: 'Вернуться на главную',
    searchPlaceholder: 'Поиск темы, закона, ведомства или #тега...',
    searchAriaLabel: 'Поиск',
    clearSearchLabel: 'Очистить поиск',
    allTopicsFilter: 'Все темы',
    resultsCountLabel: 'Доступно материалов',
    noResultsLabel: 'По вашему запросу материалы не найдены.',
    publishedDateLabel: 'Дата публикации',
    officialSourceLabel: 'Официальный источник',
    warningSignsTitle: 'Предупреждающие признаки',
    practicalTipsTitle: 'Практические рекомендации',
    infographicTitle: 'Профилактическая инфографика',
    videoPlayerTitle: 'Защищённый видеоинструктаж',
    protectionNoticeTitle: 'Защита авторских прав и конфиденциальности',
    protectionRuleDefault:
      'В веб-браузере скачивание, пересылка и копирование ограничены (системные скриншоты технически блокируются только в приложении Android через FLAG_SECURE).',
    protectionRuleTriggered:
      'Предупреждение: Данное действие (скачивание, пересылка или копирование) ограничено для защиты конфиденциальности пострадавших и авторских прав.',
    playLabel: 'Воспроизвести',
    pauseLabel: 'Пауза',
    nextSlideLabel: 'Далее',
    prevSlideLabel: 'Назад',
    downloadBlockedLabel: 'Скачивание ограничено',
    shareBlockedLabel: 'Пересылка ограничена',
    languageNames: {
      tg: 'Тоҷикӣ',
      ru: 'Русский',
      uz: 'O‘zbekcha',
      en: 'English',
    },
    navLabels: {
      awareness: 'Осведомлённость',
      legal: 'Правовая база',
      sos: 'Связь и SOS',
      quiz: 'Тестирование',
      settings: 'Настройки',
    },
    moduleTitles: {
      awareness: 'ОСВЕДОМЛЁННОСТЬ И ПРОФИЛАКТИКА',
      legal: 'ПРАВОВАЯ БАЗА',
      sos: 'СВЯЗЬ И SOS',
      quiz: 'ПРОВЕРКА ЗНАНИЙ',
      settings: 'НАСТРОЙКИ',
    },
    moduleCardTaglines: {
      awareness: 'Материалы и советы для предотвращения рисков',
      legal: 'Законодательство и права граждан',
      sos: 'Официальные органы и экстренная помощь',
      quiz: 'Проверка знаний и практические тесты',
      settings: 'Параметры интерфейса и доступности',
    },
    openCardButton: 'Открыть',
    themeLabel: 'Оформление экрана',
    lightLabel: 'Светлая',
    darkLabel: 'Тёмная',
    fontSizeLabel: 'Размер текста',
    standardLabel: 'Стандартный',
    largeLabel: 'Крупный',
    resetPrefsLabel: 'Сбросить настройки',
    quickExitLabel: 'Быстрый выход',
    footerSectionsTitle: 'Разделы платформы',
    footerAccessibilityTitle: 'Доступность и безопасность',
    footerMission:
      'Национальная цифровая просветительская и правовая платформа для повышения осведомлённости граждан, распознавания рисков и безопасного доступа к официальной помощи.',
    footerGovernance:
      'Публикация материалов и контактов осуществляется только на основе официальных источников Республики Таджикистан. Платформа не отправляет автоматические SOS и не собирает личные данные.',
    footerSlogan: 'Достоинство человека бесценно. Его защита — наш долг.',
    footerCopyright: '© 2026 ҲИМОЯ — Республика Таджикистан. Все права защищены.',
    hero: {
      sloganLine1: 'Защитим достоинство каждого человека.',
      sloganLine2: 'Будем бдительны, предупредим угрозы и обеспечим справедливость.',
      badgeSlogan: 'Всегда на стороне человека!',
      ctaMore: 'Подробнее',
      ctaSos: 'Экстренная помощь (SOS)',
      emblemAlt: 'Официальная эмблема национальной платформы «ҲИМОЯ»',
    },
    homeSections: {
      mainSectionsTitle: 'Основные разделы',
      mainSectionsSubtitle:
        'Для профилактики торговли людьми и защиты прав человека',
      importantTitle: 'Важная информация',
      importantPoints: [
        'Торговля людьми — тяжкое уголовное преступление!',
        'Каждый человек имеет право на свободную и безопасную жизнь',
        'При угрозе незамедлительно обратитесь за официальной помощью',
      ],
      importantLink: 'Читать далее',
      warningTitle: 'Будьте осторожны!',
      warningSubtitle: 'Основные признаки торговли людьми:',
      warningPoints: [
        'Применение насилия, шантажа и угроз',
        'Принуждение к труду или оказанию услуг',
        'Ограничение свободы и удержание паспорта',
      ],
      warningLink: 'Подробнее',
      contactTitle: 'Связаться с нами',
      contactDescription:
        'Перейдите к реестру ведомств и безопасному помощнику обращения за правовой помощью',
      contactButton: 'Открыть',
    },
    breadcrumbs: {
      ariaLabel: 'Навигационная цепочка',
      home: 'Главная',
      topicPrefix: 'Тема №',
    },
    confirmModal: {
      title: 'Правило безопасности экстренной связи (SOS)',
      subtitle: 'Прозрачное уведомление и подтверждение пользователя',
      closeAriaLabel: 'Закрыть окно уведомления',
      paragraph1:
        'В целях вашей безопасности платформа «ҲИМОЯ» никогда не отправляет автоматические вызовы или сообщения SOS и не имитирует фиктивную отправку.',
      paragraph2:
        'Номера в разделе «Связь и SOS» отмечены прозрачным статусом до получения официального подтверждения от уполномоченных ведомств Республики Таджикистан.',
      callout:
        'Если вы находитесь в непосредственной опасности, свяжитесь напрямую с местной полицией или экстренной службой и при необходимости воспользуйтесь кнопкой «Быстрый выход».',
      closeButton: 'Закрыть',
      goToSosButton: 'Перейти в СВЯЗЬ И SOS',
    },
  },
  uz: {
    brandTitle: 'ҲИМОЯ',
    brandSubtitle: 'ODAM SAVDOSIGA QARSHI',
    countryLabel: 'Tojikiston Respublikasi · Milliy himoya va ogohlantirish platformasi',
    skipToContent: 'Asosiy mazmunga o‘tish',
    homeLink: 'Bosh sahifa',
    homeNavShort: 'Asosiy',
    navAriaLabel: 'Asosiy navigatsiya',
    menuOpenLabel: 'Mobil menyuni ochish',
    menuCloseLabel: 'Mobil menyuni yopish',
    languageSelectorLabel: 'Tilni tanlash',
    sosHeaderButton: 'Tezkor aloqa',
    backToHome: 'Bosh sahifaga qaytish',
    searchPlaceholder: 'Mavzu, qonun, idora yoki #heshtegni qidirish...',
    searchAriaLabel: 'Qidiruv',
    clearSearchLabel: 'Tozalash',
    allTopicsFilter: 'Barcha mavzular',
    resultsCountLabel: 'Mavjud mavzular',
    noResultsLabel: 'So‘rovingiz bo‘yicha mavzu topilmadi.',
    publishedDateLabel: 'Nashr sanasi',
    officialSourceLabel: 'Rasmiy manba',
    warningSignsTitle: 'Ogohlantiruvchi belgilar',
    practicalTipsTitle: 'Amaliy maslahatlar',
    infographicTitle: 'Profilaktik infografika',
    videoPlayerTitle: 'Himoyalangan video-qo‘llanma',
    protectionNoticeTitle: 'Mualliflik huquqi va maxfiylik himoyasi',
    protectionRuleDefault:
      'Veb-brauzerda yuklab olish, ulashish va nusxalash cheklangan (tizimli skrinshotlar texnik jihatdan faqat Android ilovasida FLAG_SECURE orqali bloklanadi).',
    protectionRuleTriggered:
      'Ogohlantirish: Ushbu amal (yuklab olish, ulashish yoki nusxalash) jabrlanuvchilar maxfiyligi va mualliflik huquqini himoya qilish maqsadida taqiqlangan.',
    playLabel: 'Ijro etish',
    pauseLabel: 'To‘xtatish',
    nextSlideLabel: 'Keyingi qism',
    prevSlideLabel: 'Oldingi qism',
    downloadBlockedLabel: 'Yuklab olish cheklangan',
    shareBlockedLabel: 'Ulashish cheklangan',
    languageNames: {
      tg: 'Тоҷикӣ',
      ru: 'Русский',
      uz: 'O‘zbekcha',
      en: 'English',
    },
    navLabels: {
      awareness: 'Ogohlantirish',
      legal: 'Huquqiy baza',
      sos: 'Aloqa va SOS',
      quiz: 'Sinov',
      settings: 'Sozlamalar',
    },
    moduleTitles: {
      awareness: 'OGOHLANTIRISH VA OLDINI OLISH',
      legal: 'HUQUQIY BAZA',
      sos: 'ALOQA VA SOS',
      quiz: 'BILIM SINOVI',
      settings: 'SOZLAMALAR',
    },
    moduleCardTaglines: {
      awareness: 'Xavflarning oldini olish uchun ma’lumot va tavsiyalar',
      legal: 'Qonunchilik va fuqarolarning huquqlari',
      sos: 'Rasmiy idoralar va tezkor yordam',
      quiz: 'Bilim sinovi va savolnomalar',
      settings: 'Ilova va qulaylik sozlamalari',
    },
    openCardButton: 'Ochish',
    themeLabel: 'Ekran ko‘rinishi',
    lightLabel: 'Yorug‘',
    darkLabel: 'Qorong‘i',
    fontSizeLabel: 'Matn o‘lchami',
    standardLabel: 'Standart',
    largeLabel: 'Katta',
    resetPrefsLabel: 'Boshlang‘ich sozlamalarni tiklash',
    quickExitLabel: 'Tezkor chiqish',
    footerSectionsTitle: 'Platforma bo‘limlari',
    footerAccessibilityTitle: 'Qulaylik va xavfsizlik',
    footerMission:
      'Fuqarolarning huquqiy xabardorligini oshirish, xavflarni erta aniqlash va rasmiy yordamga xavfsiz murojaat qilishga bag‘ishlangan milliy raqamli platforma.',
    footerGovernance:
      'Materiallar va aloqa raqamlari faqat Tojikiston Respublikasining rasmiy manbalari asosida joylashtiriladi. Platforma avtomatik SOS yubormaydi va shaxsiy ma’lumotlarni yig‘maydi.',
    footerSlogan: 'Inson qadri yuksakdir. Uni himoya qilish — burchimizdir.',
    footerCopyright:
      '© 2026 ҲИМОЯ — Tojikiston Respublikasi. Barcha huquqlar himoyalangan.',
    hero: {
      sloganLine1: 'Inson qadrini himoya qilaylik.',
      sloganLine2: 'Ogoh bo‘laylik, oldini olaylik, adolatni ta’minlaylik.',
      badgeSlogan: 'Har doim inson yonida!',
      ctaMore: 'Batafsil ma’lumot',
      ctaSos: 'Tezkor yordam (SOS)',
      emblemAlt: '«ҲИМОЯ» milliy platformasining rasmiy ramzi',
    },
    homeSections: {
      mainSectionsTitle: 'Asosiy bo‘limlar',
      mainSectionsSubtitle:
        'Odam savdosining oldini olish va inson huquqlarini himoya qilish uchun',
      importantTitle: 'Muhim ma’lumot',
      importantPoints: [
        'Odam savdosi — og‘ir jinoyatdir!',
        'Har bir shaxs erkin va xavfsiz yashash huquqiga ega',
        'Xavf tug‘ilganda zudlik bilan rasmiy yordamga murojaat qiling',
      ],
      importantLink: 'Batafsil o‘qish',
      warningTitle: 'Ehtiyot bo‘ling!',
      warningSubtitle: 'Odam savdosining asosiy belgilari:',
      warningPoints: [
        'Zo‘ravonlik va tahdiddan foydalanish',
        'Majburiy mehnat yoki xizmatga jalb qilish',
        'Erkinlikni cheklash va pasportni olib qo‘yish',
      ],
      warningLink: 'Batafsil ma’lumot',
      contactTitle: 'Biz bilan aloqa',
      contactDescription:
        'Huquqiy maslahat va xavfsiz murojaat matnini tayyorlash uchun rasmiy bo‘limga kiring',
      contactButton: 'Ochish',
    },
    breadcrumbs: {
      ariaLabel: 'Sahifa yo‘nalishi',
      home: 'Asosiy',
      topicPrefix: 'Mavzu №',
    },
    confirmModal: {
      title: 'Tezkor aloqa (SOS) xavfsizlik qoidasi',
      subtitle: 'Shaffof ogohlantirish va foydalanuvchi tasdig‘i',
      closeAriaLabel: 'Ogohlantirish oynasini yopish',
      paragraph1:
        'Xavfsizligingiz uchun «ҲИМОЯ» platformasi hech qachon avtomatik SOS xabari yoki qo‘ng‘irog‘ini yubormaydi va soxta yuborishni ko‘rsatmaydi.',
      paragraph2:
        '«Aloqa va SOS» bo‘limidagi raqamlar Tojikiston Respublikasining tegishli idoralari tomonidan rasman tasdiqlangunga qadar shaffof belgi bilan ko‘rsatilgan.',
      callout:
        'Agar bevosita xavf ostida bo‘lsangiz, mahalliy huquq-tartibot idoralari yoki shoshilinch yordam xizmatlari bilan bevosita bog‘laning va zarur bo‘lganda «Tezkor chiqish» tugmasidan foydalaning.',
      closeButton: 'Yopish',
      goToSosButton: 'ALOQA VA SOS bo‘limiga o‘tish',
    },
  },
  en: {
    brandTitle: 'ҲИМОЯ',
    brandSubtitle: 'AGAINST HUMAN TRAFFICKING',
    countryLabel: 'Republic of Tajikistan · National Protection & Awareness Platform',
    skipToContent: 'Skip to main content',
    homeLink: 'Home',
    homeNavShort: 'Home',
    navAriaLabel: 'Primary navigation',
    menuOpenLabel: 'Open mobile menu',
    menuCloseLabel: 'Close mobile menu',
    languageSelectorLabel: 'Select language',
    sosHeaderButton: 'Emergency Help',
    backToHome: 'Back to Home',
    searchPlaceholder: 'Search topic, law, authority, or #tag...',
    searchAriaLabel: 'Search',
    clearSearchLabel: 'Clear search',
    allTopicsFilter: 'All topics',
    resultsCountLabel: 'Available topics',
    noResultsLabel: 'No topics matched your search.',
    publishedDateLabel: 'Published date',
    officialSourceLabel: 'Official source',
    warningSignsTitle: 'Warning Signs',
    practicalTipsTitle: 'Practical Guidance',
    infographicTitle: 'Prevention Infographic',
    videoPlayerTitle: 'Protected Briefing Player',
    protectionNoticeTitle: 'Copyright & Victim Privacy Protection',
    protectionRuleDefault:
      'Direct downloading, sharing, and copying are deterred in the browser (OS-level screenshots can only be blocked natively on Android via FLAG_SECURE).',
    protectionRuleTriggered:
      'Policy Notice: This action (downloading, sharing, or copying) is restricted to protect victim privacy and official educational copyright.',
    playLabel: 'Play Briefing',
    pauseLabel: 'Pause',
    nextSlideLabel: 'Next Chapter',
    prevSlideLabel: 'Previous Chapter',
    downloadBlockedLabel: 'Download Restricted',
    shareBlockedLabel: 'Sharing Restricted',
    languageNames: {
      tg: 'Тоҷикӣ',
      ru: 'Русский',
      uz: 'O‘zbekcha',
      en: 'English',
    },
    navLabels: {
      awareness: 'Awareness',
      legal: 'Legal Base',
      sos: 'Contact & SOS',
      quiz: 'Assessment',
      settings: 'Settings',
    },
    moduleTitles: {
      awareness: 'AWARENESS & PREVENTION',
      legal: 'LEGAL REPOSITORY',
      sos: 'EMERGENCY & SOS',
      quiz: 'KNOWLEDGE ASSESSMENT',
      settings: 'SETTINGS',
    },
    moduleCardTaglines: {
      awareness: 'Briefings and practical guidance to prevent risks',
      legal: 'Tajikistan statutes and fundamental citizen rights',
      sos: 'Competent institutions and safe emergency guidance',
      quiz: 'Scenario-based quizzes and knowledge checks',
      settings: 'Language, readability, and privacy controls',
    },
    openCardButton: 'Open',
    themeLabel: 'Appearance',
    lightLabel: 'Light',
    darkLabel: 'Dark',
    fontSizeLabel: 'Text size',
    standardLabel: 'Standard',
    largeLabel: 'Large',
    resetPrefsLabel: 'Reset preferences',
    quickExitLabel: 'Quick Exit',
    footerSectionsTitle: 'Platform Modules',
    footerAccessibilityTitle: 'Accessibility & Safety',
    footerMission:
      'A national digital awareness, prevention, and legal-information platform empowering citizens to recognize risks and access verified institutional help safely.',
    footerGovernance:
      'All educational records and contacts rely strictly on official Republic of Tajikistan sources. This platform never sends automated SOS alerts or collects personal citizen data.',
    footerSlogan: 'Human dignity stands above all. Protecting it is our shared duty.',
    footerCopyright:
      '© 2026 ҲИМОЯ — Republic of Tajikistan. All rights reserved.',
    hero: {
      sloganLine1: 'Let us uphold human dignity.',
      sloganLine2: 'Stay alert, prevent harm, and ensure justice for every person.',
      badgeSlogan: 'Always by every person’s side!',
      ctaMore: 'Learn More',
      ctaSos: 'Emergency Help (SOS)',
      emblemAlt: 'Official emblem of the ҲИМОЯ national platform',
    },
    homeSections: {
      mainSectionsTitle: 'Core Modules',
      mainSectionsSubtitle:
        'Dedicated to preventing human trafficking and protecting human rights',
      importantTitle: 'Important Information',
      importantPoints: [
        'Human trafficking is a grave criminal offense!',
        'Every person has the right to live freely and safely',
        'If in danger, reach out to official authorities immediately',
      ],
      importantLink: 'Read More',
      warningTitle: 'Stay Vigilant!',
      warningSubtitle: 'Primary signs of human trafficking:',
      warningPoints: [
        'Use of coercion, violence, or intimidation',
        'Forced labor or coerced servitude',
        'Restricted movement and passport confiscation',
      ],
      warningLink: 'Learn More',
      contactTitle: 'Contact Support',
      contactDescription:
        'Access competent state directories and prepare safe help messages on your device',
      contactButton: 'Open',
    },
    breadcrumbs: {
      ariaLabel: 'Breadcrumb',
      home: 'Home',
      topicPrefix: 'Topic #',
    },
    confirmModal: {
      title: 'Emergency Contact (SOS) Safety Policy',
      subtitle: 'Transparent notice and explicit user confirmation',
      closeAriaLabel: 'Close safety notice dialog',
      paragraph1:
        'For your safety, the ҲИМОЯ platform never dispatches automated SOS calls or messages and never simulates fake emergency alerts.',
      paragraph2:
        'Institution entries in Contact & SOS clearly indicate their verification status until official hotline numbers are confirmed by Tajikistan authorities.',
      callout:
        'If you face immediate physical danger, contact local emergency services directly and use the Quick Exit button if your device may be monitored.',
      closeButton: 'Close',
      goToSosButton: 'Open CONTACT & SOS',
    },
  },
};
