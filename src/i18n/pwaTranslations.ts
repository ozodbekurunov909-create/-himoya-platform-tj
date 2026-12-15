import type {LanguageCode} from '../types/domain';

export interface PwaDictionary {
  cardTitle: string;
  cardSubtitle: string;
  connectionLabel: string;
  onlineLabel: string;
  offlineLabel: string;
  offlineBannerText: string;
  offlineBannerHint: string;
  cacheReadyLabel: string;
  cachePendingLabel: string;
  updateAvailableTitle: string;
  updateAvailableBody: string;
  updateNowButton: string;
  installStatusLabel: string;
  installedBadge: string;
  installedDesc: string;
  installButton: string;
  installReadyDesc: string;
  installUnavailableNotice: string;
  chromeStepsTitle: string;
  chromeSteps: readonly string[];
  iosStepsTitle: string;
  iosSteps: readonly string[];
  offlineScopeTitle: string;
  offlineWorksLabel: string;
  offlineWorksList: readonly string[];
  offlineRequiresNetLabel: string;
  offlineRequiresNetList: readonly string[];
  privacyCacheGuarantee: string;
  dismissedNotice: string;
  onlineGuard: {
    statusOffline: string;
    title: string;
    description: string;
    retryButton: string;
    stillOfflineNotice: string;
    emergencyNote: string;
  };
  notifications: {
    sectionTitle: string;
    sectionDesc: string;
    buttonLabel: string;
    statusGranted: string;
    statusDenied: string;
    statusDefault: string;
    statusUnsupported: string;
    testTitle: string;
    testBody: string;
    sentFeedback: string;
    blockedFeedback: string;
  };
}

export const PWA_TRANSLATIONS: Record<LanguageCode, PwaDictionary> = {
  tg: {
    cardTitle: 'Насби барнома (PWA) ва кори офлайн',
    cardSubtitle:
      'Насби «ҲИМОЯ» дар экрани асосии смартфон (Android / Chrome) ва шаффофияти пурра дар бораи имкониятҳои офлайн.',
    connectionLabel: 'Ҳолати пайваст',
    onlineLabel: 'Онлайн',
    offlineLabel: 'Офлайн (бе интернет)',
    offlineBannerText:
      'Шумо дар ҳолати офлайн қарор доред. Маводи захирашудаи омӯзишӣ ва ҳуқуқӣ дастрасанд; амалҳои серверӣ ва пайвандҳои берунӣ интернет талаб мекунанд.',
    offlineBannerHint: 'Офлайн',
    cacheReadyLabel: 'Қолаби барнома ва маводи асосӣ захира шудаанд',
    cachePendingLabel: 'Омодасозии кэши офлайн идома дорад ё дастгирӣ намешавад',
    updateAvailableTitle: 'Нусхаи нави «ҲИМОЯ» омода аст',
    updateAvailableBody:
      'Барои гирифтани навсозиҳои бехатар ва маводи тасдиқшуда барномаро нав кунед.',
    updateNowButton: 'Навсозии бехатар',
    installStatusLabel: 'Ҳолати насб',
    installedBadge: 'Барнома насб шудааст (Standalone)',
    installedDesc:
      '«ҲИМОЯ» аллакай дар реҷаи мустақили барнома кушода шудааст ё дар дастгоҳ насб аст.',
    installButton: 'Насб кардан дар дастгоҳ (Chrome / Android)',
    installReadyDesc:
      'Браузер имкони насби мустақимро тасдиқ кард. Пас аз насб барнома аз экрани асосии телефон кушода мешавад.',
    installUnavailableNotice:
      'Тугмаи насби худкор дар ин браузер ё равзанаи пешнамоиш фаъол нест. Аз дастури расмии Chrome дар поён истифода баред.',
    chromeStepsTitle: 'Чӣ гуна дар Android (Google Chrome) насб кардан мумкин аст:',
    chromeSteps: [
      'Платформаи «ҲИМОЯ»-ро дар браузери Google Chrome боз кунед.',
      'Дар кунҷи болоии рост ба нишонаи меню (⋮) пахш кунед.',
      '«Насби барнома» (Install app) ё «Илова ба экрани асосӣ» (Add to Home screen)-ро интихоб ва тасдиқ намоед.',
    ],
    iosStepsTitle: 'Барои iPhone / iPad (Safari):',
    iosSteps: [
      'Дар поёни браузери Safari тугмаи «Мубодила» (Share)-ро пахш кунед.',
      '«Ба экрани асосӣ илова кардан» (Add to Home Screen)-ро интихоб намоед.',
    ],
    offlineScopeTitle: 'Имкониятҳо ва маҳдудиятҳои ҳолати офлайн',
    offlineWorksLabel: 'Дар реҷаи насбшуда (PWA):',
    offlineWorksList: [
      'Кушодани фаврии барнома аз экрани асосии смартфон (Standalone).',
      'Намоиши саҳифаи санҷиши пайваст ба интернет ҳангоми набудани шабака.',
    ],
    offlineRequiresNetLabel: 'Реҷаи ҳатмии онлайн (OnlineGuard):',
    offlineRequiresNetList: [
      'Тамоми бахшҳои «ҲИМОЯ» танҳо бо пайвасти фаъоли интернет кор мекунанд.',
      'Ҳангоми қатъи интернет саҳифаи санҷиши пайваст намоиш дода мешавад.',
    ],
    privacyCacheGuarantee:
      'Кафолати махфият: Service Worker ҳеҷ гоҳ маълумоти шиноснома, муроҷиатҳои махфӣ, PIN-код ё токенҳои авторизатсияро дар кэши умумӣ захира намекунад.',
    dismissedNotice:
      'Равзанаи насб муваққатан баста шуд. Шумо метавонед онро аз менюи Chrome (⋮) низ насб кунед.',
    onlineGuard: {
      statusOffline: 'Пайваст қатъ шудааст',
      title: 'Пайваст ба интернет зарур аст',
      description:
        'Платформаи «ҲИМОЯ» танҳо дар реҷаи онлайн кор мекунад ва дар ҳолати офлайн фаъол намешавад. Лутфан интернетро фаъол намоед.',
      retryButton: 'Санҷиши дубора',
      stillOfflineNotice: 'Ҳанӯз пайваст ба интернет барқарор нашудааст.',
      emergencyNote:
        'Дар ҳолати хатари фаврӣ, шумо метавонед бе интернет низ мустақиман ба рақамҳои расмии ёрии фаврии минтақаи худ занг занед.',
    },
    notifications: {
      sectionTitle: 'Огоҳиномаҳои фаврии амниятӣ (Push / Web)',
      sectionDesc:
        'Барои қабули огоҳиҳои фаврӣ оид ба бюллетенҳои нави расмӣ ва қоидаҳои бехатарӣ огоҳиномаҳои браузерро фаъол кунед (бидуни интишори маълумоти шахсӣ).',
      buttonLabel: 'Фаъолсозӣ / Санҷиши огоҳиномаҳо',
      statusGranted: 'Иҷозат дода шуд',
      statusDenied: 'Дар танзимоти браузер манъ шудааст',
      statusDefault: 'Интизори тасдиқ',
      statusUnsupported: 'Дар ин браузер ё муҳити пешнамоиш дастгирӣ намешавад',
      testTitle: 'ҲИМОЯ — Огоҳиномаҳо фаъол шуданд',
      testBody:
        'Маълумоти нави расмӣ ва огоҳиҳои амниятӣ ба дастгоҳи шумо расонида мешаванд.',
      sentFeedback: 'Огоҳиномаи санҷишӣ бо муваффақият фиристода шуд.',
      blockedFeedback:
        'Иҷозати огоҳинома рад шуд ё дар ин браузер/равзанаи пешнамоиш дастрас нест.',
    },
  },
  ru: {
    cardTitle: 'Установка приложения (PWA) и офлайн-режим',
    cardSubtitle:
      'Установка «ҲИМОЯ» на главный экран смартфона (Android / Chrome) и прозрачное описание офлайн-функций.',
    connectionLabel: 'Статус подключения',
    onlineLabel: 'Онлайн',
    offlineLabel: 'Офлайн (нет сети)',
    offlineBannerText:
      'Вы работаете в офлайн-режиме. Доступны сохранённые учебные и правовые материалы; внешние ссылки и серверные действия требуют интернета.',
    offlineBannerHint: 'Офлайн',
    cacheReadyLabel: 'Оболочка и базовые материалы готовы к офлайн-просмотру',
    cachePendingLabel: 'Офлайн-кэш ещё формируется или недоступен',
    updateAvailableTitle: 'Доступно обновление «ҲИМОЯ»',
    updateAvailableBody:
      'Обновите приложение безопасно, чтобы применить свежие улучшения и материалы.',
    updateNowButton: 'Безопасно обновить',
    installStatusLabel: 'Статус установки',
    installedBadge: 'Приложение уже установлено (Standalone)',
    installedDesc:
      'Платформа «ҲИМОЯ» уже запущена как установленное приложение на вашем устройстве.',
    installButton: 'Установить приложение (Chrome / Android)',
    installReadyDesc:
      'Браузер подтвердил готовность к установке. После подтверждения значок «ҲИМОЯ» появится на главном экране.',
    installUnavailableNotice:
      'Прямая кнопка установки сейчас недоступна в этом браузере или режиме предпросмотра. Используйте инструкцию Chrome ниже.',
    chromeStepsTitle: 'Как установить на Android через Google Chrome:',
    chromeSteps: [
      'Откройте платформу «ҲИМОЯ» в браузере Google Chrome.',
      'Нажмите на значок меню (⋮) в правом верхнем углу браузера.',
      'Выберите «Установить приложение» (Install app) или «Добавить на гл. экран» и подтвердите установку.',
    ],
    iosStepsTitle: 'Для iPhone / iPad (Safari):',
    iosSteps: [
      'Нажмите кнопку «Поделиться» (Share) на панели Safari.',
      'Выберите пункт «На экран „Домой“» (Add to Home Screen).',
    ],
    offlineScopeTitle: 'Что работает офлайн и что требует интернета',
    offlineWorksLabel: 'В установленном приложении (PWA):',
    offlineWorksList: [
      'Быстрый запуск иконки платформы с главного экрана смартфона (Standalone).',
      'Отображение экрана проверки подключения при отсутствии интернета.',
    ],
    offlineRequiresNetLabel: 'Обязательный онлайн-режим (OnlineGuard):',
    offlineRequiresNetList: [
      'Все разделы платформы «ҲИМОЯ» работают только при активном подключении к интернету.',
      'При потере сети отображается защитный экран проверки соединения.',
    ],
    privacyCacheGuarantee:
      'Гарантия приватности: Service Worker никогда не кэширует паспортные данные, конфиденциальные обращения, PIN-коды и токены доступа.',
    dismissedNotice:
      'Запрос установки отклонён. Вы всегда можете установить приложение через меню Chrome (⋮).',
    onlineGuard: {
      statusOffline: 'Нет подключения к сети',
      title: 'Требуется подключение к интернету',
      description:
        'Платформа «ҲИМОЯ» работает только в онлайн-режиме и недоступна офлайн. Пожалуйста, включите интернет.',
      retryButton: 'Проверить снова',
      stillOfflineNotice: 'Подключение к интернету пока не обнаружено.',
      emergencyNote:
        'При непосредственной угрозе вы можете позвонить в официальные экстренные службы с телефона и без интернета.',
    },
    notifications: {
      sectionTitle: 'Уведомления о новых бюллетенях и безопасности',
      sectionDesc:
        'Включите уведомления браузера, чтобы получать оповещения о новых официальных материалах и предупреждениях (без раскрытия личных данных).',
      buttonLabel: 'Включить / Проверить уведомления',
      statusGranted: 'Разрешены',
      statusDenied: 'Заблокированы в настройках браузера',
      statusDefault: 'Ожидается подтверждение',
      statusUnsupported: 'Не поддерживаются в этом браузере или фрейме',
      testTitle: 'ҲИМОЯ — Уведомления активны',
      testBody:
        'Новые официальные материалы и предупреждения безопасности будут поступать на ваше устройство.',
      sentFeedback: 'Тестовое уведомление успешно отправлено.',
      blockedFeedback:
        'Разрешение на уведомления отклонено или недоступно в текущем браузере.',
    },
  },
  uz: {
    cardTitle: 'Ilovani o‘rnatish (PWA) va oflayn ishlash',
    cardSubtitle:
      '«ҲИМОЯ» platformasini Android / Chrome ekraniga o‘rnatish hamda oflayn imkoniyatlar haqida aniq ma’lumot.',
    connectionLabel: 'Ulanish holati',
    onlineLabel: 'Onlayn',
    offlineLabel: 'Oflayn (internet yo‘q)',
    offlineBannerText:
      'Siz oflayn rejimdasiz. Saqlangan o‘quv va huquqiy materiallar ochiq; tashqi havolalar va server amallari internet talab qiladi.',
    offlineBannerHint: 'Oflayn',
    cacheReadyLabel: 'Ilova qobig‘i va asosiy materiallar oflayn ko‘rishga tayyor',
    cachePendingLabel: 'Oflayn kesh tayyorlanmoqda yoki qo‘llab-quvvatlanmaydi',
    updateAvailableTitle: '«ҲИМОЯ» ning yangi versiyasi tayyor',
    updateAvailableBody:
      'Yangilangan materiallar va xavfsizlik tuzatishlarini qo‘llash uchun xavfsiz yangilang.',
    updateNowButton: 'Xavfsiz yangilash',
    installStatusLabel: 'O‘rnatish holati',
    installedBadge: 'Ilova allaqachon o‘rnatilgan (Standalone)',
    installedDesc:
      '«ҲИМОЯ» allaqachon qurilmangizda mustaqil ilova ko‘rinishida ishga tushirilgan.',
    installButton: 'Ilovani o‘rnatish (Chrome / Android)',
    installReadyDesc:
      'Brauzer to‘g‘ridan-to‘g‘ri o‘rnatishni tasdiqladi. O‘rnatilgach belgi asosiy ekranda paydo bo‘ladi.',
    installUnavailableNotice:
      'Hozirgi brauzer yoki ko‘rib chiqish oynasida tezkor o‘rnatish tugmasi mavjud emas. Quyidagi Chrome ko‘rsatmasidan foydalaning.',
    chromeStepsTitle: 'Android telefonida Google Chrome orqali o‘rnatish tartibi:',
    chromeSteps: [
      '«ҲИМОЯ» platformasini Google Chrome brauzerida oching.',
      'Yuqori o‘ng burchakdagi menyu belgisini (⋮) bosing.',
      '«Ilovani o‘rnatish» (Install app) yoki «Bosh ekranga qo‘shish» bandini tanlab tasdiqlang.',
    ],
    iosStepsTitle: 'iPhone / iPad (Safari) uchun:',
    iosSteps: [
      'Safari panelidagi «Ulashish» (Share) tugmasini bosing.',
      '«Bosh ekranga qo‘shish» (Add to Home Screen) bandini tanlang.',
    ],
    offlineScopeTitle: 'Oflayn rejim imkoniyatlari va cheklovlari',
    offlineWorksLabel: 'O‘rnatilgan ilova ko‘rinishida (PWA):',
    offlineWorksList: [
      'Smartfon bosh ekranidan «ҲИМОЯ» belgisini tezkor ochish (Standalone).',
      'Internet uzilganda aloqani tekshirish oynasini xavfsiz ko‘rsatish.',
    ],
    offlineRequiresNetLabel: 'Majburiy onlayn rejim (OnlineGuard):',
    offlineRequiresNetList: [
      '«ҲИМОЯ» platformasi faqat onlayn rejimda ishlaydi va oflayn ishlamaydi.',
      'Internet uzilganda davom etish uchun aloqani yoqish talab etiladi.',
    ],
    privacyCacheGuarantee:
      'Maxfiylik kafolati: Service Worker pasport ma’lumotlari, maxfiy murojaatlar, PIN-kod yoki avtorizatsiya tokenlarini keshga saqlamaydi.',
    dismissedNotice:
      'O‘rnatish oynasi bekor qilindi. Istalgan vaqtda Chrome menyusi (⋮) orqali o‘rnatishingiz mumkin.',
    onlineGuard: {
      statusOffline: 'Internet aloqasi yo‘q',
      title: 'Internet aloqasi zarur',
      description:
        '«ҲИМОЯ» platformasi faqat onlayn rejimda ishlaydi va oflayn ishlamaydi. Iltimos, internetni yoqing.',
      retryButton: 'Qayta tekshirish',
      stillOfflineNotice: 'Internet aloqasi hali ham aniqlanmadi.',
      emergencyNote:
        'Favqulodda xavf holatida internetsiz ham hududingizdagi rasmiy shoshilinch xizmatlarga qo‘ng‘iroq qilishingiz mumkin.',
    },
    notifications: {
      sectionTitle: 'Xavfsizlik va rasmiy xabarlar bildirishnomalari',
      sectionDesc:
        'Yangi rasmiy materiallar va xavfsizlik ogohlantirishlari haqida tezkor xabardor bo‘lish uchun brauzer bildirishnomalarini yoqing (shaxsiy ma’lumotlarsiz).',
      buttonLabel: 'Bildirishnomalarni yoqish / Tekshirish',
      statusGranted: 'Faol (ruxsat berilgan)',
      statusDenied: 'Brauzer sozlamalarida rad etilgan',
      statusDefault: 'Tasdiqlash kutilmoqda',
      statusUnsupported: 'Ushbu brauzer yoki ko‘rib chiqish oynasida qo‘llab-quvvatlanmaydi',
      testTitle: 'ҲИМОЯ — Bildirishnomalar faol',
      testBody:
        'Yangi xabarlar va xavfsizlik ogohlantirishlari qurilmangizga yuborib turiladi.',
      sentFeedback: 'Sinov bildirishnomasi muvaffaqiyatli yuborildi.',
      blockedFeedback:
        'Bildirishnomalar uchun ruxsat berilmadi yoki ushbu brauzerda mavjud emas.',
    },
  },
  en: {
    cardTitle: 'App Installation (PWA) & Offline Support',
    cardSubtitle:
      'Install ҲИМОЯ onto your smartphone home screen (Android / Chrome) with clear, honest offline boundaries.',
    connectionLabel: 'Connection status',
    onlineLabel: 'Online',
    offlineLabel: 'Offline',
    offlineBannerText:
      'You are currently offline. Cached educational and legal briefings remain readable; external links and server-dependent actions require an internet connection.',
    offlineBannerHint: 'Offline',
    cacheReadyLabel: 'App shell and essential educational assets are cached offline',
    cachePendingLabel: 'Offline shell cache is preparing or unavailable in this context',
    updateAvailableTitle: 'A new version of ҲИМОЯ is ready',
    updateAvailableBody:
      'Apply the update safely to load the latest verified materials and safeguards.',
    updateNowButton: 'Update Safely',
    installStatusLabel: 'Installation status',
    installedBadge: 'Installed (Standalone App)',
    installedDesc:
      'ҲИМОЯ is already running in standalone installed mode on this device.',
    installButton: 'Install ҲИМОЯ App (Chrome / Android)',
    installReadyDesc:
      'Your browser confirmed installation eligibility. Confirming adds the official ҲИМОЯ icon to your home screen.',
    installUnavailableNotice:
      'One-tap installation is unavailable in this browser or preview frame. Follow the Chrome installation steps below on your device.',
    chromeStepsTitle: 'How to install on Android using Google Chrome:',
    chromeSteps: [
      'Open the ҲИМОЯ platform in Google Chrome.',
      'Tap the browser menu icon (⋮) in the top-right corner.',
      'Select "Install app" or "Add to Home screen" and confirm.',
    ],
    iosStepsTitle: 'For iPhone / iPad (Safari):',
    iosSteps: [
      'Tap the Share icon in Safari.',
      'Choose "Add to Home Screen".',
    ],
    offlineScopeTitle: 'What works offline vs. what requires internet',
    offlineWorksLabel: 'Installed PWA launcher features:',
    offlineWorksList: [
      'Direct standalone app launch from your device home screen.',
      'Clean connectivity prompt screen whenever the device goes offline.',
    ],
    offlineRequiresNetLabel: 'Online-only operation (OnlineGuard):',
    offlineRequiresNetList: [
      'The ҲИМОЯ platform operates strictly in online mode and does not run offline.',
      'An active internet connection is required to resume full access.',
    ],
    privacyCacheGuarantee:
      'Privacy safeguard: The service worker never caches passport records, confidential applicant reports, PINs, or authentication tokens.',
    dismissedNotice:
      'Install prompt was dismissed. You can still install anytime from the Chrome menu (⋮).',
    onlineGuard: {
      statusOffline: 'No internet connection',
      title: 'Internet Connection Required',
      description:
        'The ҲИМОЯ platform operates strictly in online mode and does not work offline. Please enable your internet connection.',
      retryButton: 'Check Again',
      stillOfflineNotice: 'No active internet connection was detected yet.',
      emergencyNote:
        'In immediate physical danger, you can always dial local official emergency services from your phone without internet.',
    },
    notifications: {
      sectionTitle: 'Official Safety Alerts & Notifications',
      sectionDesc:
        'Enable browser notifications to receive timely alerts when new verified official bulletins or safety advisories are published (no personal data is exposed).',
      buttonLabel: 'Enable / Test Notifications',
      statusGranted: 'Enabled',
      statusDenied: 'Blocked in browser settings',
      statusDefault: 'Pending permission',
      statusUnsupported: 'Unsupported in this browser or preview frame',
      testTitle: 'ҲИМОЯ — Notifications Active',
      testBody:
        'New official bulletins and safety advisories will be delivered to your device.',
      sentFeedback: 'Test notification dispatched successfully.',
      blockedFeedback:
        'Notification permission was declined or is unavailable in this browser context.',
    },
  },
};
