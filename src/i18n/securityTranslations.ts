import type {LanguageCode} from '../types/domain';

export interface SecurityDictionary {
  portalTitle: string;
  portalSubtitle: string;
  roleGuestLabel: string;
  roleOrdinaryTitle: string;
  roleOrdinaryBadge: string;
  roleOrdinaryDesc: string;
  roleApplicantTitle: string;
  roleApplicantBadge: string;
  roleApplicantDesc: string;
  switchRoleButton: string;
  lockNowButton: string;
  signOutButton: string;
  wipeDataButton: string;
  nameLabel: string;
  namePlaceholder: string;
  ageConfirmLabel: string;
  contactHintLabel: string;
  contactHintPlaceholder: string;
  pinLabel: string;
  pinPlaceholder: string;
  pinConfirmLabel: string;
  pinHelper: string;
  registerOrdinarySubmit: string;
  registerApplicantSubmit: string;
  validationNameError: string;
  validationAgeError: string;
  validationPinFormatError: string;
  validationPinMismatchError: string;
  passportNoticeTitle: string;
  passportNoticeBody: string;
  passportStatusBadge: string;
  rbacOrdinaryBlockedTitle: string;
  rbacOrdinaryBlockedBody: string;
  feedbackTitle: string;
  feedbackSubtitle: string;
  feedbackLoginPrompt: string;
  feedbackLoginButton: string;
  feedbackPlaceholder: string;
  feedbackRuleNotice: string;
  feedbackSubmitButton: string;
  feedbackEmptyList: string;
  feedbackModerationError: string;
  feedbackSuccessNotice: string;
  applicantWorkspaceTitle: string;
  applicantWorkspaceSubtitle: string;
  caseSubjectLabel: string;
  caseSubjectPlaceholder: string;
  caseRegionLabel: string;
  caseRegionPlaceholder: string;
  caseTypeLabel: string;
  caseTypes: readonly string[];
  caseUrgencyLabel: string;
  urgencyStandard: string;
  urgencyUrgent: string;
  caseSummaryLabel: string;
  caseSummaryPlaceholder: string;
  caseSubmitButton: string;
  caseSavedNotice: string;
  caseTrackerTitle: string;
  caseTrackerEmpty: string;
  statusDraftEncrypted: string;
  statusAwaitingChannel: string;
  caseValidationError: string;
  securitySettingsTitle: string;
  autoLockLabel: string;
  autoLockMinutesSuffix: string;
  biometricLabel: string;
  biometricSupported: string;
  biometricUnsupported: string;
  biometricEnableButton: string;
  biometricEnabledState: string;
  biometricErrorNotice: string;
  lockScreenTitle: string;
  lockScreenSubtitle: string;
  lockScreenPinPlaceholder: string;
  lockScreenUnlockButton: string;
  lockScreenBiometricButton: string;
  lockScreenWrongPin: string;
  lockScreenWipeFallback: string;
  platformArchitectureTitle: string;
  webSafeguardsTitle: string;
  webSafeguardsItems: readonly string[];
  androidNativeTitle: string;
  androidNativeItems: readonly string[];
  authGate: {
    modalTitle: string;
    modalSubtitle: string;
    stepLabel: string;
    closeLabel: string;
    backButton: string;
    continueButton: string;
    honestSessionNote: string;
    pinStepTitle: string;
    pinStepSubtitle: string;
    pinSaveButton: string;
    pinSkipButton: string;
    biometricStepTitle: string;
    biometricStepSubtitle: string;
    biometricConfirmButton: string;
    biometricSkipButton: string;
    openSettingsWorkspace: string;
  };
}

export const SECURITY_TRANSLATIONS: Record<LanguageCode, SecurityDictionary> = {
  tg: {
    portalTitle: 'Назорати дастрасӣ ва нақшҳои корбар (RBAC)',
    portalSubtitle:
      'Тақсимоти мустақили ду сатҳи корбар: «Оддӣ корбар» барои мутолиа ва шарҳҳо, ва «Муроҷиаткунанда» барои сабти махфии рамзгузошта бо PIN-код.',
    roleGuestLabel: 'Меҳмон (Мутолиаи озод)',
    roleOrdinaryTitle: 'ОДДӢ КОРБАР',
    roleOrdinaryBadge: 'Дастрасии омӯзишӣ ва шарҳ',
    roleOrdinaryDesc:
      'Бақайдгирии оддӣ (ном/тахаллус ва тасдиқи синну сол) барои мутолиаи мавод, санҷиш ва навиштани фикр дар мавзӯъҳо. Ба парвандаҳои махфӣ дастрасӣ надорад.',
    roleApplicantTitle: 'МУРОҶИАТКУНАНДА',
    roleApplicantBadge: 'Муҳити махфии рамзгузошта',
    roleApplicantDesc:
      'Ҷараёни мустақили муҳофизатшуда бо PIN-коди шахсӣ, рамзгузории AES-256-GCM дар дастгоҳ ва қулфи худкор барои омодасозии муроҷиати махфӣ.',
    switchRoleButton: 'Иваз кардани нақш',
    lockNowButton: 'Қулфи фаврӣ',
    signOutButton: 'Баромад аз сессия',
    wipeDataButton: 'Поксозии маълумоти маҳаллӣ',
    nameLabel: 'Ном ё тахаллуси бехатар',
    namePlaceholder: 'Масалан: Шаҳрванд ё тахаллус...',
    ageConfirmLabel: 'Тасдиқ мекунам, ки синну солам 16+ ё зери назорати калонсолон аст.',
    contactHintLabel: 'Роҳи тамос (ихтиёрӣ — бе рақами шиноснома)',
    contactHintPlaceholder: 'Масалан: шаҳр ё ишораи умумӣ...',
    pinLabel: 'PIN-коди амниятӣ (4 то 8 рақам)',
    pinPlaceholder: 'Масалан: 4829',
    pinConfirmLabel: 'Такрори PIN-код',
    pinHelper:
      'PIN-код бо алгоритми PBKDF2-SHA256 тасдиқ шуда, калиди рамзгузории маълумоти шумо танҳо дар хотираи фаъол нигоҳ дошта мешавад.',
    registerOrdinarySubmit: 'Фаъолсозии нақши «ОДДӢ КОРБАР»',
    registerApplicantSubmit: 'Фаъолсозии нақши «МУРОҶИАТКУНАНДА» бо PIN',
    validationNameError: 'Лутфан ном ё тахаллусро (ҳадди ақал 2 аломат) ворид намоед.',
    validationAgeError: 'Тасдиқи синну сол барои бақайдгирӣ ҳатмӣ аст.',
    validationPinFormatError: 'PIN-код бояд аз 4 то 8 рақами дақиқ иборат бошад.',
    validationPinMismatchError: 'PIN-код ва такрори он мувофиқат намекунанд.',
    passportNoticeTitle: 'Огоҳии қонунӣ оид ба шиноснома ва ҳуҷҷатҳо',
    passportNoticeBody:
      'Дар ин нусхаи веб-браузерӣ рақами шиноснома, акси шаҳодатнома ё ID-и давлатӣ ҷамъоварӣ ва захира намешавад. Тасдиқи пурраи шиносномавӣ танҳо пас аз пайваст шудан ба сервери расмии рамзгузошта ва мувофиқ ба қонунгузории ҶТ фаъол мегардад.',
    passportStatusBadge: 'Тасдиқи шиноснома: То пайвасти сервери қонунӣ маҳдуд аст',
    rbacOrdinaryBlockedTitle: 'Дастрасӣ ба муҳити махфӣ маҳдуд аст',
    rbacOrdinaryBlockedBody:
      'Тибқи сиёсати амниятии RBAC, корбари оддӣ («ОДДӢ КОРБАР») ҳеҷ гоҳ муроҷиатҳои махфии «МУРОҶИАТКУНАНДА»-ро дида наметавонад.',
    feedbackTitle: 'Фикру мулоҳиза оид ба мавзӯъ',
    feedbackSubtitle:
      'Шарҳи омӯзишӣ танҳо барои корбарони бақайдгирифташуда кушода буда, дар дастгоҳи шумо нигоҳ дошта мешавад.',
    feedbackLoginPrompt:
      'Барои гузоштани фикр ё мулоҳиза дар ин мавзӯъ, лутфан ҳамчун «ОДДӢ КОРБАР» ё «МУРОҶИАТКУНАНДА» ворид шавед.',
    feedbackLoginButton: 'Ворид шудан / Бақайдгирӣ',
    feedbackPlaceholder: 'Фикри эҳтиромонаи худро бидуни ном ё маълумоти шахсии ҷабрдида нависед...',
    feedbackRuleNotice:
      'Қоида: Ифшои ном/рақами шиносномаи ҷабрдида ва таҳқиру айбдоркунӣ қатъиян манъ аст.',
    feedbackSubmitButton: 'Сабти фикр',
    feedbackEmptyList: 'Ҳоло дар ин мавзӯъ фикру мулоҳизае сабт нашудааст.',
    feedbackModerationError:
      'Огоҳӣ: Матни фикр бояд ҳадди ақал 6 аломат дошта бошад ва калимаҳои таҳқиромез ё маълумоти шахсӣ надошта бошад.',
    feedbackSuccessNotice: 'Фикри шумо дар хотираи маҳаллии платформа сабт гардид.',
    applicantWorkspaceTitle: 'Парвандаи махфии муроҷиаткунанда (Рамзгузошта)',
    applicantWorkspaceSubtitle:
      'Тамоми сабтҳо пеш аз захира дар дастгоҳ бо калиди AES-256-GCM рамзгузорӣ мешаванд ва бе PIN-коди шумо хонда намешаванд.',
    caseSubjectLabel: 'Мавзӯи муроҷиат',
    caseSubjectPlaceholder: 'Масалан: Пешниҳоди шубҳаноки кор дар хориҷа...',
    caseRegionLabel: 'Минтақа ё шаҳр',
    caseRegionPlaceholder: 'Масалан: Душанбе, Суғд, Хатлон...',
    caseTypeLabel: 'Намуди ҳолат',
    caseTypes: [
      'Шартномаи шубҳаноки корӣ ё фиреб',
      'Нигоҳдории маҷбурии шиноснома',
      'Маҳдудсозии озодӣ ё маҷбурсозӣ',
      'Машварати фаврии ҳуқуқӣ ва паноҳгоҳ',
    ],
    caseUrgencyLabel: 'Дараҷаи фаврӣ',
    urgencyStandard: 'Муроҷиати нақшавӣ',
    urgencyUrgent: 'Таҳдиди фаврӣ',
    caseSummaryLabel: 'Тавсифи бехатар (бидуни рақами шиноснома)',
    caseSummaryPlaceholder: 'Маълумоти муҳимро барои муроҷиати минбаъда омода созед...',
    caseSubmitButton: 'Рамзгузорӣ ва сабти муроҷиат',
    caseSavedNotice: 'Муроҷиат бо рамзгузории AES-256-GCM сабт шуд.',
    caseTrackerTitle: 'Пайгирии муроҷиатҳои рамзгузоштаи ман',
    caseTrackerEmpty: 'Ҳанӯз муроҷиати рамзгузошта сабт нашудааст.',
    statusDraftEncrypted: 'Дар дастгоҳ рамзгузорӣ шуд',
    statusAwaitingChannel: 'Омода барои ирсол тавассути канали расмӣ',
    caseValidationError: 'Лутфан мавзӯъ, минтақа ва тавсифи муроҷиатро пурра ворид намоед.',
    securitySettingsTitle: 'Амнияти сессия, PIN-код ва биометрия',
    autoLockLabel: 'Мӯҳлати қулфи худкор ҳангоми бефаъолиятӣ',
    autoLockMinutesSuffix: 'дақиқа',
    biometricLabel: 'Аутентификатсияи биометрӣ (WebAuthn)',
    biometricSupported: 'Дастгоҳ ва браузери шумо модули биометриро дастгирӣ мекунад.',
    biometricUnsupported:
      'Дар ин браузер ё дастгоҳ биометрияи WebAuthn дастрас нест; қулфи PIN-код фаъол мебошад.',
    biometricEnableButton: 'Пайваст кардани биометрия',
    biometricEnabledState: 'Биометрия фаъол аст',
    biometricErrorNotice: 'Пайвастшавии биометрӣ аз тарафи корбар бекор шуд ё дастрас нест.',
    lockScreenTitle: 'Платформаи «ҲИМОЯ» қулф шудааст',
    lockScreenSubtitle:
      'Барои кушодани дастрасӣ ба муҳити махфии рамзгузошта PIN-коди худро ворид кунед ё аз биометрия истифода баред.',
    lockScreenPinPlaceholder: 'PIN-код...',
    lockScreenUnlockButton: 'Кушодан',
    lockScreenBiometricButton: 'Кушодан бо биометрия',
    lockScreenWrongPin: 'PIN-код нодуруст аст. Лутфан боз санҷед.',
    lockScreenWipeFallback: 'Баромад ва поксозии сессия',
    platformArchitectureTitle: 'Шаффофияти амниятӣ: Веб-браузер ва Android',
    webSafeguardsTitle: 'Муҳофизат ва маҳдудиятҳои веб-браузер',
    webSafeguardsItems: [
      'Рамзгузории маҳаллии AES-256-GCM бо PIN (PBKDF2) ва қулфи худкор ҳангоми бефаъолиятӣ.',
      'Аломати обӣ (watermark) ва маҳдудияти нусхагирӣ/паҳнкунӣ дар дастурҳои омӯзишӣ.',
      'Шаффофият: Веб-браузерҳо наметавонанд аксбардории экранро (OS Screenshot) пурра манъ кунанд.',
    ],
    androidNativeTitle: 'Имкониятҳои амниятии барномаи Android',
    androidNativeItems: [
      'Блоккунии сахтафзории скриншот ва сабти экран тавассути FLAG_SECURE.',
      'Нигоҳдории калидҳои рамзгузорӣ дар Android Keystore ва биометрияи сахтафзорӣ.',
    ],
    authGate: {
      modalTitle: '«ҲИМОЯ» — Воридшавӣ ва ҳифзи сессия',
      modalSubtitle:
        'Нақши худро интихоб кунед ва муҳофизати дастгоҳро бо PIN-код ё биометрия фаъол намоед.',
      stepLabel: 'Қадам',
      closeLabel: 'Пӯшидани равзана',
      backButton: 'Бозгашт',
      continueButton: 'Идома додан',
      honestSessionNote:
        'Эзоҳ: Дар ин нусхаи веб-барнома рамзи шабакаҳои иҷтимоӣ ё акси шиноснома ба сервери берунӣ фиристода намешавад.',
      pinStepTitle: 'Танзими PIN-коди амниятӣ',
      pinStepSubtitle:
        'Барои ҳифзи сессия ва рамзгузории маҳаллӣ PIN-коди 4 то 8-рақама ворид кунед.',
      pinSaveButton: 'Сабти PIN-код',
      pinSkipButton: 'Идома бе PIN-код (танҳо хониш ва шарҳ)',
      biometricStepTitle: 'Изи ангушт ё шинохти чеҳра',
      biometricStepSubtitle:
        'Дар дастгоҳи шумо модули биометрии WebAuthn ошкор шуд. Оё мехоҳед онро низ пайваст кунед?',
      biometricConfirmButton: 'Бале, биометрияро фаъол кунед',
      biometricSkipButton: 'Танҳо бо PIN-код идома додан',
      openSettingsWorkspace: 'Кушодани утоқи махфӣ дар Танзимот',
    },
  },
  ru: {
    portalTitle: 'Контроль доступа и роли пользователей (RBAC)',
    portalSubtitle:
      'Две независимые роли: «Обычный пользователь» для обучения и отзывов, и «Заявитель» с PIN-защитой и локальным шифрованием AES-256-GCM.',
    roleGuestLabel: 'Гость (Открытое чтение)',
    roleOrdinaryTitle: 'ОБЫЧНЫЙ ПОЛЬЗОВАТЕЛЬ',
    roleOrdinaryBadge: 'Чтение материалов и отзывы',
    roleOrdinaryDesc:
      'Базовая регистрация (имя/псевдоним и подтверждение возраста) для чтения, тестирования и отзывов по темам. Без доступа к конфиденциальным делам.',
    roleApplicantTitle: 'ЗАЯВИТЕЛЬ',
    roleApplicantBadge: 'Защищённая шифрованная среда',
    roleApplicantDesc:
      'Отдельный профиль с личным PIN-кодом, локальным шифрованием AES-256-GCM и автоблокировкой для конфиденциальных обращений.',
    switchRoleButton: 'Сменить роль',
    lockNowButton: 'Заблокировать сейчас',
    signOutButton: 'Выйти из сессии',
    wipeDataButton: 'Очистить локальные данные',
    nameLabel: 'Имя или безопасный псевдоним',
    namePlaceholder: 'Например: Гражданин или псевдоним...',
    ageConfirmLabel: 'Подтверждаю достижение возраста 16+ либо сопровождение законного представителя.',
    contactHintLabel: 'Ориентир связи (необязательно — без номера паспорта)',
    contactHintPlaceholder: 'Например: город или общий ориентир...',
    pinLabel: 'Защитный PIN-код (от 4 до 8 цифр)',
    pinPlaceholder: 'Например: 4829',
    pinConfirmLabel: 'Повторите PIN-код',
    pinHelper:
      'PIN проверяется через PBKDF2-SHA256; ключ шифрования хранится исключительно в оперативной памяти до блокировки.',
    registerOrdinarySubmit: 'Войти как «ОБЫЧНЫЙ ПОЛЬЗОВАТЕЛЬ»',
    registerApplicantSubmit: 'Создать профиль «ЗАЯВИТЕЛЬ» с PIN',
    validationNameError: 'Введите имя или псевдоним (минимум 2 символа).',
    validationAgeError: 'Для регистрации необходимо подтвердить возраст.',
    validationPinFormatError: 'PIN-код должен состоять строго из 4–8 цифр.',
    validationPinMismatchError: 'Введённые PIN-коды не совпадают.',
    passportNoticeTitle: 'Правовое уведомление о паспорте и документах',
    passportNoticeBody:
      'В веб-версии номера паспортов, фото документов и гос-ID не собираются и не сохраняются. Паспортная верификация станет доступна только после подключения официального защищённого сервера.',
    passportStatusBadge: 'Паспортная проверка: отключена до подключения официального сервера',
    rbacOrdinaryBlockedTitle: 'Доступ к конфиденциальной среде запрещён',
    rbacOrdinaryBlockedBody:
      'Согласно правилам RBAC, «Обычный пользователь» не имеет доступа к шифрованным обращениям «Заявителя».',
    feedbackTitle: 'Отзыв и комментарий к материалу',
    feedbackSubtitle:
      'Отзывы доступны только зарегистрированным пользователям и сохраняются локально на вашем устройстве.',
    feedbackLoginPrompt:
      'Чтобы оставить комментарий к материалу, зарегистрируйтесь в роли «Обычный пользователь» или «Заявитель».',
    feedbackLoginButton: 'Регистрация / Вход',
    feedbackPlaceholder: 'Оставьте уважительный комментарий без ФИО и личных данных пострадавших...',
    feedbackRuleNotice:
      'Правило: разглашение данных пострадавших, обвинение жертвы и оскорбления строго запрещены.',
    feedbackSubmitButton: 'Сохранить отзыв',
    feedbackEmptyList: 'По этой теме пока нет сохранённых комментариев.',
    feedbackModerationError:
      'Предупреждение: текст должен содержать от 6 символов и не нарушать правила конфиденциальности.',
    feedbackSuccessNotice: 'Ваш комментарий сохранён в локальной сессии.',
    applicantWorkspaceTitle: 'Конфиденциальный раздел заявителя (Зашифровано)',
    applicantWorkspaceSubtitle:
      'Все записи шифруются ключом AES-256-GCM перед сохранением в браузере и недоступны без вашего PIN-кода.',
    caseSubjectLabel: 'Тема обращения',
    caseSubjectPlaceholder: 'Например: Сомнительное предложение работы за рубежом...',
    caseRegionLabel: 'Город или регион',
    caseRegionPlaceholder: 'Например: Душанбе, Согд, Хатлон...',
    caseTypeLabel: 'Характер ситуации',
    caseTypes: [
      'Подозрительный контракт или обман посредника',
      'Незаконное удержание паспорта',
      'Ограничение свободы или угрозы',
      'Консультация по убежищу и правовой помощи',
    ],
    caseUrgencyLabel: 'Срочность',
    urgencyStandard: 'Обычное обращение',
    urgencyUrgent: 'Высокая срочность',
    caseSummaryLabel: 'Безопасное описание (без номера паспорта)',
    caseSummaryPlaceholder: 'Кратко зафиксируйте обстоятельства для обращения в ведомство...',
    caseSubmitButton: 'Зашифровать и сохранить обращение',
    caseSavedNotice: 'Обращение зашифровано (AES-256-GCM) и сохранено на устройстве.',
    caseTrackerTitle: 'Мои зашифрованные обращения',
    caseTrackerEmpty: 'Сохранённых конфиденциальных обращений пока нет.',
    statusDraftEncrypted: 'Зашифровано локально на устройстве',
    statusAwaitingChannel: 'Готово к передаче по официальному каналу',
    caseValidationError: 'Заполните тему, регион и описание обращения.',
    securitySettingsTitle: 'Безопасность сессии, PIN-код и биометрия',
    autoLockLabel: 'Автоблокировка при неактивности',
    autoLockMinutesSuffix: 'мин.',
    biometricLabel: 'Биометрическая проверка (WebAuthn)',
    biometricSupported: 'Устройство и браузер поддерживают платформенную биометрию.',
    biometricUnsupported:
      'Платформенная биометрия в текущем браузере недоступна; активна защита PIN-кодом.',
    biometricEnableButton: 'Подключить биометрию',
    biometricEnabledState: 'Биометрия подключена',
    biometricErrorNotice: 'Проверка биометрии отменена или недоступна на устройстве.',
    lockScreenTitle: 'Платформа «ҲИМОЯ» заблокирована',
    lockScreenSubtitle:
      'Введите ваш PIN-код или используйте биометрию для расшифровки конфиденциальной сессии.',
    lockScreenPinPlaceholder: 'PIN-код...',
    lockScreenUnlockButton: 'Разблокировать',
    lockScreenBiometricButton: 'Разблокировать по биометрии',
    lockScreenWrongPin: 'Неверный PIN-код. Повторите попытку.',
    lockScreenWipeFallback: 'Выйти и очистить сессию',
    platformArchitectureTitle: 'Прозрачность защиты: Веб-браузер и Android',
    webSafeguardsTitle: 'Меры и ограничения веб-браузера',
    webSafeguardsItems: [
      'Локальное шифрование AES-256-GCM с PIN-ключом (PBKDF2) и таймер автоблокировки.',
      'Динамический водяной знак и сдерживание копирования в учебных брифингах.',
      'Честное ограничение: веб-браузеры не могут технически заблокировать системные скриншоты ОС.',
    ],
    androidNativeTitle: 'Нативные возможности приложения Android',
    androidNativeItems: [
      'Блокировка скриншотов и записи экрана средствами FLAG_SECURE.',
      'Аппаратное хранение ключей в Android Keystore и системная биометрия.',
    ],
    authGate: {
      modalTitle: '«ҲИМОЯ» — Вход и защита сессии',
      modalSubtitle:
        'Выберите роль доступа и настройте защиту устройства с помощью PIN-кода или биометрии.',
      stepLabel: 'Шаг',
      closeLabel: 'Закрыть окно',
      backButton: 'Назад',
      continueButton: 'Продолжить',
      honestSessionNote:
        'Примечание: данная веб-версия не запрашивает пароли соцсетей и не отправляет сканы паспорта на внешние серверы.',
      pinStepTitle: 'Установка защитного PIN-кода',
      pinStepSubtitle:
        'Введите от 4 до 8 цифр для защиты вашей сессии и локального ключа шифрования.',
      pinSaveButton: 'Сохранить PIN-код',
      pinSkipButton: 'Продолжить без PIN-кода (чтение и отзывы)',
      biometricStepTitle: 'Отпечаток пальца или распознавание лица',
      biometricStepSubtitle:
        'На устройстве обнаружен платформенный модуль биометрии WebAuthn. Подключить его к вашей сессии?',
      biometricConfirmButton: 'Да, подключить биометрию',
      biometricSkipButton: 'Продолжить только с PIN-кодом',
      openSettingsWorkspace: 'Открыть защищённый кабинет в Настройках',
    },
  },
  uz: {
    portalTitle: 'Kirish nazorati va foydalanuvchi rollari (RBAC)',
    portalSubtitle:
      'Ikki mustaqil rol: o‘qish va fikr qoldirish uchun «Oddiy foydalanuvchi», hamda PIN-kod va AES-256-GCM shifrlash bilan himoyalangan «Murojaatchi».',
    roleGuestLabel: 'Mehmon (Erkin o‘qish)',
    roleOrdinaryTitle: 'ODDIY FOYDALANUVCHI',
    roleOrdinaryBadge: 'O‘quv materiallari va fikrlar',
    roleOrdinaryDesc:
      'O‘qish, bilim sinovi va mavzularga fikr bildirish uchun oddiy ro‘yxatdan o‘tish (ism/taxallus va yosh tasdig‘i). Maxfiy murojaatlarga kira olmaydi.',
    roleApplicantTitle: 'MUROJAATCHI',
    roleApplicantBadge: 'Shifrlangan maxfiy muhit',
    roleApplicantDesc:
      'Shaxsiy PIN-kod, qurilmadagi AES-256-GCM shifrlash va avtomatik qulflash bilan himoyalangan maxfiy murojaatlar bo‘limi.',
    switchRoleButton: 'Rolni almashtirish',
    lockNowButton: 'Darhol qulflash',
    signOutButton: 'Sessiyadan chiqish',
    wipeDataButton: 'Mahalliy ma’lumotlarni tozalash',
    nameLabel: 'Ism yoki xavfsiz taxallus',
    namePlaceholder: 'Masalan: Fuqaro yoki taxallus...',
    ageConfirmLabel: 'Yoshim 16+ ekanini yoki katta yoshli vakil nazoratida ekanimni tasdiqlayman.',
    contactHintLabel: 'Aloqa belgisi (ixtiyoriy — pasport raqamisiz)',
    contactHintPlaceholder: 'Masalan: shahar yoki umumiy ma’lumot...',
    pinLabel: 'Xavfsizlik PIN-kodi (4 dan 8 tagacha raqam)',
    pinPlaceholder: 'Masalan: 4829',
    pinConfirmLabel: 'PIN-kodni takrorlang',
    pinHelper:
      'PIN-kod PBKDF2-SHA256 orqali tekshiriladi; shifrlash kaliti faqat qulf ochiq paytda xotirada saqlanadi.',
    registerOrdinarySubmit: '«ODDIY FOYDALANUVCHI» sifatida kirish',
    registerApplicantSubmit: 'PIN bilan «MUROJAATCHI» profilini yaratish',
    validationNameError: 'Iltimos, ism yoki taxallusni (kamida 2 belgi) kiriting.',
    validationAgeError: 'Ro‘yxatdan o‘tish uchun yosh tasdig‘i majburiy.',
    validationPinFormatError: 'PIN-kod faqat 4–8 ta raqamdan iborat bo‘lishi kerak.',
    validationPinMismatchError: 'Kiritilgan PIN-kodlar mos kelmadi.',
    passportNoticeTitle: 'Pasport va hujjatlar bo‘yicha qonuniy ogohlantirish',
    passportNoticeBody:
      'Ushbu veb-brauzer talqinida pasport raqami, guvohnoma surati yoki davlat ID ma’lumotlari yig‘ilmaydi va saqlanmaydi. Pasport tasdig‘i faqat qonuniy shifrlangan server ulanganidan so‘ng yoqiladi.',
    passportStatusBadge: 'Pasport tekshiruvi: Qonuniy server ulangungacha cheklangan',
    rbacOrdinaryBlockedTitle: 'Maxfiy bo‘limga kirish taqiqlangan',
    rbacOrdinaryBlockedBody:
      'RBAC xavfsizlik qoidalariga ko‘ra, oddiy foydalanuvchi «Murojaatchi»ning shifrlangan murojaatlarini ko‘ra olmaydi.',
    feedbackTitle: 'Mavzu bo‘yicha fikr va mulohaza',
    feedbackSubtitle:
      'Fikr qoldirish faqat ro‘yxatdan o‘tgan foydalanuvchilar uchun mavjud va qurilmangizda mahalliy saqlanadi.',
    feedbackLoginPrompt:
      'Ushbu mavzuda fikr qoldirish uchun «Oddiy foydalanuvchi» yoki «Murojaatchi» sifatida ro‘yxatdan o‘ting.',
    feedbackLoginButton: 'Ro‘yxatdan o‘tish / Kirish',
    feedbackPlaceholder: 'Jabrlanuvchining ismi yoki shaxsiy ma’lumotlarisiz xushmuomala fikr yozing...',
    feedbackRuleNotice:
      'Qoida: Jabrlanuvchi shaxsini oshkor qilish, uni ayblash va haqorat qilish qat’iyan taqiqlanadi.',
    feedbackSubmitButton: 'Fikrni saqlash',
    feedbackEmptyList: 'Bu mavzu bo‘yicha hozircha fikrlar saqlanmagan.',
    feedbackModerationError:
      'Ogohlantirish: Fikr matni kamida 6 ta belgidan iborat bo‘lishi va maxfiylik qoidalarini buzmasligi kerak.',
    feedbackSuccessNotice: 'Fikringiz mahalliy xotirada saqlandi.',
    applicantWorkspaceTitle: 'Murojaatchining maxfiy bo‘limi (Shifrlangan)',
    applicantWorkspaceSubtitle:
      'Barcha yozuvlar saqlashdan oldin AES-256-GCM kaliti bilan shifrlanadi va PIN-kodingizsiz o‘qilmaydi.',
    caseSubjectLabel: 'Murojaat mavzusi',
    caseSubjectPlaceholder: 'Masalan: Xorijda shubhali ish taklifi...',
    caseRegionLabel: 'Shahar yoki viloyat',
    caseRegionPlaceholder: 'Masalan: Dushanbe, So‘g‘d, Xatlon...',
    caseTypeLabel: 'Vaziyat turi',
    caseTypes: [
      'Shubhali mehnat shartnomasi yoki firibgarlik',
      'Pasportni noqonuniy olib qo‘yish',
      'Erkinlikni cheklash yoki tahdid',
      'Boshpana va huquqiy maslahat zarurati',
    ],
    caseUrgencyLabel: 'Shoshilinchlik darajasi',
    urgencyStandard: 'Rejali murojaat',
    urgencyUrgent: 'Shoshilinch xavf',
    caseSummaryLabel: 'Xavfsiz tavsif (pasport raqamisiz)',
    caseSummaryPlaceholder: 'Rasmiy murojaat uchun asosiy holatni xavfsiz qayd eting...',
    caseSubmitButton: 'Shifrlash va murojaatni saqlash',
    caseSavedNotice: 'Murojaat AES-256-GCM orqali shifrlandi va saqlandi.',
    caseTrackerTitle: 'Mening shifrlangan murojaatlarim',
    caseTrackerEmpty: 'Hozircha saqlangan maxfiy murojaatlar yo‘q.',
    statusDraftEncrypted: 'Qurilmada shifrlangan holda saqlandi',
    statusAwaitingChannel: 'Rasmiy kanal orqali yuborishga tayyor',
    caseValidationError: 'Iltimos, mavzu, hudud va tavsif maydonlarini to‘ldiring.',
    securitySettingsTitle: 'Sessiya xavfsizligi, PIN-kod va biometriya',
    autoLockLabel: 'Harakatsizlikda avtomatik qulflash vaqti',
    autoLockMinutesSuffix: 'daqiqa',
    biometricLabel: 'Biometrik himoya (WebAuthn)',
    biometricSupported: 'Qurilma va brauzeringiz platforma biometriyasini qo‘llab-quvvatlaydi.',
    biometricUnsupported:
      'Ushbu brauzerda WebAuthn biometriyasi mavjud emas; PIN-kod himoyasi faol.',
    biometricEnableButton: 'Biometriyani ulash',
    biometricEnabledState: 'Biometriya yoqilgan',
    biometricErrorNotice: 'Biometrik tasdiqlash bekor qilindi yoki qurilmada mavjud emas.',
    lockScreenTitle: '«ҲИМОЯ» platformasi qulflangan',
    lockScreenSubtitle:
      'Shifrlangan maxfiy sessiyani ochish uchun PIN-kodingizni kiriting yoki biometriyadan foydalaning.',
    lockScreenPinPlaceholder: 'PIN-kod...',
    lockScreenUnlockButton: 'Qulfni ochish',
    lockScreenBiometricButton: 'Biometriya bilan ochish',
    lockScreenWrongPin: 'PIN-kod noto‘g‘ri. Qayta urinib ko‘ring.',
    lockScreenWipeFallback: 'Chiqish va sessiyani tozalash',
    platformArchitectureTitle: 'Xavfsizlik shaffofligi: Veb-brauzer va Android',
    webSafeguardsTitle: 'Veb-brauzer himoyasi va cheklovlari',
    webSafeguardsItems: [
      'PIN (PBKDF2) asosidagi mahalliy AES-256-GCM shifrlash va avtomatik qulflash.',
      'O‘quv materiallarida suv belgisi (watermark) va nusxalash/ulashishni cheklash.',
      'Shaffof eslatma: veb-brauzerlar tizimli skrinshotlarni (OS Screenshot) to‘liq to‘sa olmaydi.',
    ],
    androidNativeTitle: 'Android ilovasining tizimli himoyasi',
    androidNativeItems: [
      'FLAG_SECURE orqali skrinshot va ekran yozib olishni apparat darajasida bloklash.',
      'Kalitlarni Android Keystore’da saqlash va apparat biometriyasi.',
    ],
    authGate: {
      modalTitle: '«ҲИМОЯ» — Ro‘yxatdan o‘tish va himoya',
      modalSubtitle:
        'Foydalanuvchi rolini tanlang hamda qurilmangizda PIN-kod va biometrik himoyani sozlang.',
      stepLabel: 'Qadam',
      closeLabel: 'Oynani yopish',
      backButton: 'Orqaga',
      continueButton: 'Davom etish',
      honestSessionNote:
        'Eslatma: Ushbu veb-talqin ijtimoiy tarmoq parollari yoki pasport suratlarini tashqi serverlarga yubormaydi.',
      pinStepTitle: 'Xavfsizlik PIN-kodini o‘rnating',
      pinStepSubtitle:
        'Sessiyangizni va mahalliy shifrlashni himoyalash uchun 4 dan 8 tagacha raqam kiriting.',
      pinSaveButton: 'PIN-kodni saqlash',
      pinSkipButton: 'PIN-kodsiz davom etish (o‘qish va fikrlar)',
      biometricStepTitle: 'Barmoq izi yoki yuzni tanish',
      biometricStepSubtitle:
        'Qurilmangizda WebAuthn biometrik himoya aniqlandi. Keyingi kirishlarda undan ham foydalanishni xohlaysizmi?',
      biometricConfirmButton: 'Ha, biometriyani yoqish',
      biometricSkipButton: 'Faqat PIN-kod bilan davom etish',
      openSettingsWorkspace: 'Sozlamalarda maxfiy kabinetni ochish',
    },
  },
  en: {
    portalTitle: 'Access Control & User Roles (RBAC)',
    portalSubtitle:
      'Two independent user pathways: Ordinary User for briefings and public feedback, and Applicant with PIN protection and local AES-256-GCM encryption.',
    roleGuestLabel: 'Guest (Public Reading)',
    roleOrdinaryTitle: 'ORDINARY USER',
    roleOrdinaryBadge: 'Educational reading & feedback',
    roleOrdinaryDesc:
      'Basic registration (name/alias and age confirmation) for educational briefings, quizzes, and topic feedback. Strictly blocked from confidential applicant records.',
    roleApplicantTitle: 'APPLICANT',
    roleApplicantBadge: 'PIN-locked encrypted workspace',
    roleApplicantDesc:
      'Protected confidential workflow secured with a personal PIN, client-side AES-256-GCM encryption, optional WebAuthn biometrics, and auto-lock.',
    switchRoleButton: 'Switch Role',
    lockNowButton: 'Lock Now',
    signOutButton: 'Sign Out',
    wipeDataButton: 'Wipe Local Session Data',
    nameLabel: 'Name or Safe Alias',
    namePlaceholder: 'Example: Citizen or alias...',
    ageConfirmLabel: 'I confirm I am 16+ or accompanied by a parent/legal guardian.',
    contactHintLabel: 'Optional Contact Note (no passport number)',
    contactHintPlaceholder: 'Example: city or general note...',
    pinLabel: 'Security PIN (4 to 8 digits)',
    pinPlaceholder: 'Example: 4829',
    pinConfirmLabel: 'Confirm PIN',
    pinHelper:
      'Verified via PBKDF2-SHA256; the derived AES-GCM encryption key exists only in memory until locked.',
    registerOrdinarySubmit: 'Activate Ordinary User Role',
    registerApplicantSubmit: 'Activate PIN-Protected Applicant Role',
    validationNameError: 'Please enter a name or alias of at least 2 characters.',
    validationAgeError: 'Age confirmation is required to register.',
    validationPinFormatError: 'PIN must be strictly 4 to 8 digits.',
    validationPinMismatchError: 'Entered PIN values do not match.',
    passportNoticeTitle: 'Statutory & Security Notice on Passports',
    passportNoticeBody:
      'This web build never collects or stores real passport numbers, document photos, or civil IDs. Passport-based verification activates only after a lawful, audited institutional backend is connected.',
    passportStatusBadge: 'Passport Verification: Disabled until lawful backend connection',
    rbacOrdinaryBlockedTitle: 'Confidential Workspace Restricted',
    rbacOrdinaryBlockedBody:
      'Under RBAC isolation rules, an Ordinary User can never read or open confidential Applicant submissions.',
    feedbackTitle: 'Topic Feedback & Notes',
    feedbackSubtitle:
      'Feedback submission is restricted to registered users and stored strictly in your local browser.',
    feedbackLoginPrompt:
      'Register as an Ordinary User or Applicant to submit respectful feedback on this topic.',
    feedbackLoginButton: 'Register / Switch Role',
    feedbackPlaceholder: 'Share respectful feedback without victim names or personal details...',
    feedbackRuleNotice:
      'Rule: Disclosing victim names/identities, victim-blaming, or harassment is strictly prohibited.',
    feedbackSubmitButton: 'Submit Feedback',
    feedbackEmptyList: 'No local feedback recorded for this topic yet.',
    feedbackModerationError:
      'Notice: Feedback must be at least 6 characters and respect privacy and non-harassment rules.',
    feedbackSuccessNotice: 'Your feedback was saved locally.',
    applicantWorkspaceTitle: 'Confidential Applicant Workspace (Encrypted)',
    applicantWorkspaceSubtitle:
      'All entries are encrypted with AES-256-GCM before storage and cannot be read without your PIN.',
    caseSubjectLabel: 'Case Subject',
    caseSubjectPlaceholder: 'Example: Suspicious overseas job recruitment...',
    caseRegionLabel: 'City or Region',
    caseRegionPlaceholder: 'Example: Dushanbe, Sughd, Khatlon...',
    caseTypeLabel: 'Situation Category',
    caseTypes: [
      'Deceptive contract or recruitment intermediary',
      'Unlawful confiscation of passport',
      'Restricted freedom or intimidation',
      'Urgent legal & shelter guidance request',
    ],
    caseUrgencyLabel: 'Urgency Level',
    urgencyStandard: 'Standard documentation',
    urgencyUrgent: 'Urgent safety risk',
    caseSummaryLabel: 'Safe Summary (do not include passport numbers)',
    caseSummaryPlaceholder: 'Prepare encrypted notes for your lawful assistance inquiry...',
    caseSubmitButton: 'Encrypt & Save Confidential Record',
    caseSavedNotice: 'Record encrypted with AES-256-GCM and stored locally.',
    caseTrackerTitle: 'My Encrypted Applicant Records',
    caseTrackerEmpty: 'No encrypted applicant records saved yet.',
    statusDraftEncrypted: 'Encrypted locally on device',
    statusAwaitingChannel: 'Prepared for verified official channel',
    caseValidationError: 'Please provide subject, region, and summary details.',
    securitySettingsTitle: 'Session Security, PIN & Biometrics',
    autoLockLabel: 'Auto-lock inactivity timeout',
    autoLockMinutesSuffix: 'min',
    biometricLabel: 'Biometric Authentication (WebAuthn)',
    biometricSupported: 'Your device and browser support a platform biometric authenticator.',
    biometricUnsupported:
      'Platform WebAuthn biometrics are unavailable in this browser; PIN protection remains active.',
    biometricEnableButton: 'Enroll Biometrics',
    biometricEnabledState: 'Biometrics Enrolled',
    biometricErrorNotice: 'Biometric prompt was cancelled or unavailable on this device.',
    lockScreenTitle: 'ҲИМОЯ Session Locked',
    lockScreenSubtitle:
      'Enter your PIN or use enrolled biometrics to decrypt and resume your confidential workspace.',
    lockScreenPinPlaceholder: 'PIN...',
    lockScreenUnlockButton: 'Unlock Session',
    lockScreenBiometricButton: 'Unlock with Biometrics',
    lockScreenWrongPin: 'Incorrect PIN. Please verify and try again.',
    lockScreenWipeFallback: 'Sign out & wipe session',
    platformArchitectureTitle: 'Transparent Security Architecture: Web vs Android',
    webSafeguardsTitle: 'Web Browser Safeguards & Limitations',
    webSafeguardsItems: [
      'Client-side AES-256-GCM encryption derived via PBKDF2-SHA256 PIN and automatic inactivity lock.',
      'Visible briefing watermarks and copy/download deterrence on educational content.',
      'Honest disclosure: standard web browsers cannot fully block operating-system screenshots.',
    ],
    androidNativeTitle: 'Android-Native Security Capabilities',
    androidNativeItems: [
      'Hardware-enforced screenshot & screen-recording prevention via Android FLAG_SECURE.',
      'Key isolation inside Android Keystore and native system biometric prompt.',
    ],
    authGate: {
      modalTitle: 'ҲИМОЯ — Sign-In & Session Protection',
      modalSubtitle:
        'Choose your access role and secure your device session with a PIN and optional biometrics.',
      stepLabel: 'Step',
      closeLabel: 'Close dialog',
      backButton: 'Back',
      continueButton: 'Continue',
      honestSessionNote:
        'Note: This web edition never requests social-network passwords or uploads passport scans to external servers.',
      pinStepTitle: 'Set Your Security PIN',
      pinStepSubtitle:
        'Enter 4 to 8 digits to protect your session and derive your local encryption key.',
      pinSaveButton: 'Save PIN',
      pinSkipButton: 'Continue without PIN (reading & feedback)',
      biometricStepTitle: 'Fingerprint or Face Recognition',
      biometricStepSubtitle:
        'A platform WebAuthn biometric authenticator was detected on your device. Would you like to enroll it?',
      biometricConfirmButton: 'Yes, enable biometrics',
      biometricSkipButton: 'Continue with PIN only',
      openSettingsWorkspace: 'Open Encrypted Workspace in Settings',
    },
  },
};
