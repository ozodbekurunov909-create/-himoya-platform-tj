import type {EducationalTopic} from '../../types/domain';

export const BATCH_2_TOPICS: readonly EducationalTopic[] = [
  {
    id: 11,
    slug: 'social-media-messenger-recruitment',
    sections: ['awareness', 'legal'],
    categoryLabel: {
      tg: 'Амнияти рақамӣ',
      ru: 'Цифровая безопасность',
      uz: 'Raqamli xavfsizlik',
      en: 'Digital Safety',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Вазорати корҳои дохилии ҶТ ва Қонуни ҶТ № 1096',
    infographicTheme: 'digital',
    translations: {
      tg: {
        title: 'Фиреб тавассути шабакаҳои иҷтимоӣ ва паёмрасонҳо барои ҷалби пинҳонӣ',
        summary:
          'Чӣ гуна гурӯҳҳои қаллоб тавассути паёмрасонҳо ва эълонҳои бардурӯғ шаҳрвандонро ба дом мекашанд.',
        paragraphs: [
          'Тибқи таҳлилҳои Вазорати корҳои дохилии ҶТ ва меъёрҳои Қонуни ҶТ № 1096, ҷалбкунандагон имрӯз фаъолона аз паёмрасонҳо, шабакаҳои иҷтимоӣ ва каналҳои эълони кори зуддаромад истифода мебаранд.',
          'Онҳо бо таъсиси саҳифаҳои сохта ва фиристодани аксу видеоҳои бардурӯғ аз шароити «олии» кор эътимоди корбаронро ба даст оварда, сипас хоҳиш мекунанд муоширатро аз саҳифаи кушод ба суҳбати махфӣ гузаронанд.',
        ],
        warningSigns: [
          'Маоши баланд бидуни талаботи тахассус, забондонӣ ва собиқаи кор',
          'Талаб кардани махфӣ нигоҳ доштани пешниҳод аз волидон ё наздикон',
          'Рақамҳои муваққатӣ ё саҳифаҳои навтаъсиси бе суроғаи расмии офис',
        ],
        practicalTips: [
          'Ҳаргиз танҳо ба паёмрасон бовар накунед — номи ширкатро дар феҳристи расмӣ тафтиш кунед.',
          'Скриншоти саҳифа ва рақамҳои тамосро барои бехатарӣ пеш аз мулоқот ба наздикон фиристед.',
        ],
        videoDuration: '03:10',
        videoChapters: [
          'Механизми ҷалб дар шабакаҳо',
          'Нишонаҳои саҳифаҳои сохта',
          'Қоидаҳои санҷиши онлайн',
        ],
      },
      ru: {
        title: 'Обман через социальные сети и мессенджеры для скрытой вербовки',
        summary:
          'Как злоумышленники используют мессенджеры и фальшивые объявления для скрытого вовлечения граждан.',
        paragraphs: [
          'По данным МВД РТ и положениям Закона РТ № 1096, вербовщики всё чаще используют мессенджеры, социальные сети и группы с вакансиями «быстрого заработка».',
          'Создавая поддельные аккаунты с фотографиями благополучных условий труда, они входят в доверие и просят скрывать переписку и поездку от семьи.',
        ],
        warningSigns: [
          'Высокий заработок без требований к опыту и знанию языка',
          'Просьба никому не рассказывать о предложении до выезда',
          'Анонимные профили без юридического адреса и стационарных телефонов',
        ],
        practicalTips: [
          'Проверяйте юридическое лицо работодателя через официальные реестры.',
          'Не соглашайтесь на встречи с незнакомцами без уведомления родственников.',
        ],
        videoDuration: '03:10',
        videoChapters: [
          'Механизмы онлайн-вербовки',
          'Признаки фейковых профилей',
          'Правила цифровой проверки',
        ],
      },
      uz: {
        title: 'Yashirin yollash uchun ijtimoiy tarmoqlar va messenjerlar orqali aldash',
        summary:
          'Firibgar guruhlar messenjerlar va soxta e’lonlar orqali fuqarolarni qanday tuzoqqa tushirishi haqida.',
        paragraphs: [
          'Tojikiston Respublikasi Ichki ishlar vazirligi tahlillari va 1096-sonli Qonun me’yorlariga ko‘ra, yollovchilar ijtimoiy tarmoqlar va «tez daromadli» ish kanallaridan faol foydalanmoqda.',
          'Soxta sahifalar va chiroyli suratlar orqali ishonchga kirib, keyinchalik suhbatni yashirin yozishmalarga o‘tkazadilar hamda yaqinlardan sir saqlashni so‘raydilar.',
        ],
        warningSigns: [
          'Tajriba va til bilish talabisiz haddan tashqari yuqori maosh va’dasi',
          'Taklifni ota-ona va yaqinlardan sir saqlash talabi',
          'Rasmiy ofis manzili ko‘rsatilmagan yangi yoki yopiq profillar',
        ],
        practicalTips: [
          'Faqat messenjerdagi va’daga ishonmang — kompaniya nomini rasmiy manbalardan tekshiring.',
          'Uchrashuvdan avval muloqot ma’lumotlarini ishonchli yaqinlaringizga qoldiring.',
        ],
        videoDuration: '03:10',
        videoChapters: [
          'Internetda yollash usullari',
          'Soxta sahifa belgilari',
          'Onlayn tekshiruv qoidalari',
        ],
      },
      en: {
        title: 'Deception via Social Media and Messengers for Covert Recruitment',
        summary:
          'How illicit networks use messaging apps and fabricated job posts to lure victims covertly.',
        paragraphs: [
          'According to the Ministry of Internal Affairs of Tajikistan and Law No. 1096, recruiters increasingly rely on messaging platforms and social media channels advertising rapid income.',
          'By creating fake profiles with staged workplace images, recruiters build trust and encourage targets to conceal their correspondence and travel plans from family.',
        ],
        warningSigns: [
          'High wages promised without skill, language, or experience requirements',
          'Requests to keep the job offer secret from relatives',
          'Newly created anonymous profiles lacking a verified office address',
        ],
        practicalTips: [
          'Verify company registration independently rather than trusting chat messages.',
          'Share recruiter details with trusted family members before any in-person meeting.',
        ],
        videoDuration: '03:10',
        videoChapters: [
          'Online Recruitment Tactics',
          'Spotting Fake Accounts',
          'Digital Verification Rules',
        ],
      },
    },
  },
  {
    id: 12,
    slug: 'debt-bondage-financial-coercion',
    sections: ['awareness', 'legal'],
    categoryLabel: {
      tg: 'Вобастагии молиявӣ',
      ru: 'Долговая кабала',
      uz: 'Qarz qaramligi',
      en: 'Debt Bondage',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Кодекси ҷиноятии ҶТ, моддаи 130¹ ва Қонуни ҶТ № 1096',
    infographicTheme: 'justice',
    translations: {
      tg: {
        title: 'Қарзҳои сунъӣ ва вобастагии молиявӣ ҳамчун василаи маҷбурсозӣ',
        summary:
          'Шарҳи усулҳои ташкили қарзҳои ғайривоқеӣ барои нигоҳ доштани коргар дар истисмор.',
        paragraphs: [
          'Қарзи сунъӣ яке аз хатарноктарин усулҳои истисмор аст: миёнарав чипта, хӯрок ва манзилро «аз ҳисоби худ» пардохт намуда, баъд маблағи чандинкарата зиёдро ба гардани коргар бор мекунад.',
          'Тибқи моддаи 130¹ КҶ ҶТ ва Қонуни ҶТ № 1096, истифодаи вобастагии қарзӣ барои маҷбур кардан ба меҳнати бемузд ё каммузд ҳамчун савдои одамон ва истисмор бандубаст мегардад.',
        ],
        warningSigns: [
          'Набудани ҳисобу китоби шаффофи хароҷоти сафар дар шартнома',
          'Илова шудани «ҷаримаҳои» нав ҳар моҳ барои кам кардани маош',
        ],
        practicalTips: [
          'Пеш аз имзо, ҳама гуна шарти пардохти чипта ва манзилро бо рақамҳои дақиқ дар шартнома санҷед.',
          'Ба гарав мондани амвол ё шиноснома барои пардохти хароҷоти корӣ розӣ нашавед.',
        ],
        videoDuration: '02:55',
        videoChapters: [
          'Тарзи ташкили қарзи сунъӣ',
          'Мавқеи қонунгузорӣ',
          'Пешгирии вобастагии молиявӣ',
        ],
      },
      ru: {
        title: 'Искусственные долги и финансовая зависимость как инструмент принуждения',
        summary:
          'Как формируется долговая кабала и почему подобное удержание работника незаконно.',
        paragraphs: [
          'Искусственный долг возникает, когда посредник оплачивает билет и жильё «в долг», а затем предъявляет многократно завышенную сумму, которую невозможно отработать.',
          'Согласно статье 130¹ УК РТ и Закону № 1096, использование долговой зависимости для принудительного труда является формой торговли людьми.',
        ],
        warningSigns: [
          'Отсутствие прозрачной сметы расходов в письменном договоре',
          'Постоянное начисление вымышленных штрафов за жильё и питание',
        ],
        practicalTips: [
          'Фиксируйте точную стоимость проезда и условия удержаний до выезда.',
          'Не подписывайте долговые расписки без проверки нотариуса или юриста.',
        ],
        videoDuration: '02:55',
        videoChapters: [
          'Схема долговой кабалы',
          'Правовая оценка',
          'Финансовая защита',
        ],
      },
      uz: {
        title: 'Sun’iy qarzlar va moliyaviy qaramlik — majburlash vositasi sifatida',
        summary:
          'Ishchini ekspluatatsiyada ushlab turish uchun sun’iy qarzlar yaratish usullari va ularning qonunga zidligi.',
        paragraphs: [
          'Sun’iy qarz sxemasida vositachi yo‘l chiptasi va yashash xarajatlarini «o‘z hisobidan» to‘lab, keyinchalik ishchidan bir necha barobar ko‘p mablag‘ talab qiladi.',
          'TR JK 130¹-moddasi va 1096-sonli Qonunga ko‘ra, qarz qaramligi orqali majburiy mehnatga jalb qilish odam savdosi sifatida baholanadi.',
        ],
        warningSigns: [
          'Shartnomada safar xarajatlarining aniq hisob-kitobi ko‘rsatilmasligi',
          'Maoshni kamaytirish uchun har oy asossiz «jarimalar» qo‘shilishi',
        ],
        practicalTips: [
          'Safardan oldin chipta va yashash to‘lovlari shartnomada aniq raqamlar bilan yozilishini talab qiling.',
          'Huquqshunos ko‘rigisiz hech qanday qarz tilxatiga imzo chekmang.',
        ],
        videoDuration: '02:55',
        videoChapters: [
          'Sun’iy qarz sxemasi',
          'Qonunchilik bahosi',
          'Moliyaviy himoya choralari',
        ],
      },
      en: {
        title: 'Fabricated Debt and Financial Dependency as Coercion',
        summary:
          'How artificial debts are constructed to trap workers and why debt bondage is unlawful.',
        paragraphs: [
          'Debt bondage occurs when brokers advance travel or housing costs and subsequently inflate repayment demands so workers can never clear the balance.',
          'Under Criminal Code Article 130¹ and Law No. 1096, exploiting debt dependency to compel labor constitutes human trafficking.',
        ],
        warningSigns: [
          'No itemized breakdown of travel or accommodation costs in writing',
          'Recurring arbitrary fines deducted from monthly wages',
        ],
        practicalTips: [
          'Require exact itemized terms for any travel advance in a written contract.',
          'Never sign open-ended IOUs or debt acknowledgments without legal review.',
        ],
        videoDuration: '02:55',
        videoChapters: [
          'How Debt Bondage Works',
          'Legal Protections',
          'Preventing Financial Traps',
        ],
      },
    },
  },
  {
    id: 13,
    slug: 'upfront-travel-fee-scam',
    sections: ['awareness'],
    categoryLabel: {
      tg: 'Пешгирии қаллобӣ',
      ru: 'Профилактика мошенничества',
      uz: 'Firibgarlikning oldini olish',
      en: 'Fraud Prevention',
    },
    publishedDate: '13.12.2026',
    officialSource:
      'Хадамоти муҳоҷирати Вазорати меҳнат, муҳоҷират ва шуғли аҳолии ҶТ',
    infographicTheme: 'migration',
    translations: {
      tg: {
        title: 'Талаб кардани маблағ барои «роҳкиро ва ҳуҷҷат» пеш аз сафар: нишонаи қаллобӣ',
        summary:
          'Чаро пардохти пешакии маблағ ба кортҳои шахсӣ барои «раводиди фаврӣ» хатари баланди фиреб дорад.',
        paragraphs: [
          'Хадамоти муҳоҷирати ҶТ огоҳ мекунад, ки талаб кардани маблағи пешпардохт ба кортҳои бонкии шахсони воқеӣ барои «брони чипта», «тарҷума» ё «раводиди фаврӣ» яке аз нишонаҳои маъмули қаллобӣ мебошад.',
          'Ташкилотҳои расмии дорои иҷозатнома ҳамаи пардохтҳоро танҳо тавассути суратҳисоби бонкӣ бо пешниҳоди шартнома ва расиди расмӣ анҷом медиҳанд.',
        ],
        warningSigns: [
          'Шитобкорӣ: «имрӯз пул гузаронед, вагарна ҷой банд мешавад»',
          'Дархости интиқоли пул ба номи шахси ношинос бидуни расид',
        ],
        practicalTips: [
          'Ҳеҷ гоҳ пеш аз санҷиши шартнома ва иҷозатнома маблағ интиқол надиҳед.',
          'Пардохтҳоро танҳо бо расиди расмии кассавӣ ё суратҳисоби ширкат анҷом диҳед.',
        ],
        videoDuration: '02:45',
        videoChapters: [
          'Фиреби пешпардохти «роҳкиро»',
          'Фарқи пардохти расмӣ аз ғайрирасмӣ',
          'Амал ҳангоми талаби маблағ',
        ],
      },
      ru: {
        title: 'Требование оплаты за «дорогу и документы» до выезда: признак мошенничества',
        summary:
          'Почему переводы на личные карты за «срочную визу и билеты» несут высокий риск обмана.',
        paragraphs: [
          'Миграционная служба при Министерстве труда РТ предупреждает: требование предоплаты на личные карты физических лиц за «оформление визы» или «билет» является классическим признаком мошенничества.',
          'Лицензированные агентства принимают оплату строго по официальному договору через расчётный счёт с выдачей фискального документа.',
        ],
        warningSigns: [
          'Искусственная спешка с требованием перевести деньги немедленно',
          'Отказ выдать договор и квитанцию до получения предоплаты',
        ],
        practicalTips: [
          'Не переводите средства частным посредникам без официального договора.',
          'Проверяйте реквизиты компании через Миграционную службу РТ.',
        ],
        videoDuration: '02:45',
        videoChapters: [
          'Схема предоплаты',
          'Законный порядок расчётов',
          'Защита сбережений',
        ],
      },
      uz: {
        title: 'Safardan oldin «yo‘l kira va hujjat» uchun pul talab qilish: firibgarlik belgisi',
        summary:
          'Shaxsiy kartalarga «tezkor viza va chipta» uchun oldindan pul o‘tkazish nega xavfli ekanligi.',
        paragraphs: [
          'Tojikiston Respublikasi Migratsiya xizmati ogohlantiradi: jismoniy shaxslarning bank kartalariga «chipta» yoki «shoshilinch hujjat» uchun oldindan pul o‘tkazishni so‘rash firibgarlikning aniq belgisidir.',
          'Rasmiy litsenziyaga ega tashkilotlar barcha to‘lovlarni faqat shartnoma va rasmiy kvitansiya asosida kompaniya hisob raqami orqali qabul qiladi.',
        ],
        warningSigns: [
          'Shoshirish: «bugun pul o‘tkazmasangiz, joy band bo‘lib qoladi»',
          'Kvitansiyasiz begona shaxs nomiga pul jo‘natishni talab qilish',
        ],
        practicalTips: [
          'Shartnoma va litsenziyani tekshirmasdan oldin hech kimga pul o‘tkazmang.',
          'To‘lovlarni faqat rasmiy kassa cheki yoki bank hisobi orqali amalga oshiring.',
        ],
        videoDuration: '02:45',
        videoChapters: [
          'Oldindan to‘lov firibgarligi',
          'Rasmiy to‘lov tartibi',
          'Mablag‘ni himoya qilish',
        ],
      },
      en: {
        title: 'Demanding Upfront "Travel and Document" Fees: A Fraud Red Flag',
        summary:
          'Why sending advance transfers to personal accounts for "express visas or tickets" signals deception.',
        paragraphs: [
          'The Migration Service of Tajikistan warns that demanding upfront transfers to personal bank cards for "visa processing" or "ticket reservation" is a widespread recruitment scam.',
          'Licensed employment agencies process fees transparently through corporate accounts backed by written contracts and official receipts.',
        ],
        warningSigns: [
          'High-pressure urgency demanding same-day transfers',
          'Refusal to issue an official receipt or written contract before payment',
        ],
        practicalTips: [
          'Never transfer money before verifying an agency’s license and written terms.',
          'Pay only via official corporate accounts with verifiable receipts.',
        ],
        videoDuration: '02:45',
        videoChapters: [
          'Advance-Fee Scams',
          'Official Payment Standards',
          'Protecting Your Funds',
        ],
      },
    },
  },
  {
    id: 14,
    slug: 'verify-employment-agency-license',
    sections: ['awareness', 'legal'],
    categoryLabel: {
      tg: 'Иҷозатномадиҳӣ',
      ru: 'Лицензирование',
      uz: 'Litsenziyalash',
      en: 'Agency Licensing',
    },
    publishedDate: '13.12.2026',
    officialSource:
      'Қонуни ҶТ «Дар бораи иҷозатномадиҳӣ ба баъзе намудҳои фаъолият» ва Хадамоти муҳоҷират',
    infographicTheme: 'contract',
    translations: {
      tg: {
        title: 'Санҷиши иҷозатномаи расмии агентиҳои шуғл дар хориҷа',
        summary:
          'Чӣ гуна бо истифода аз талаботи қонунгузорӣ воқеӣ будани агентии бокортаъминкуниро тафтиш намоем.',
        paragraphs: [
          'Тибқи Қонуни ҶТ «Дар бораи иҷозатномадиҳӣ ба баъзе намудҳои фаъолият», миёнаравӣ барои ба кор таъмин намудани шаҳрвандон дар хориҷа фаъолияти иҷозатномадор мебошад.',
          'Ҳар як шаҳрванд ҳақ дорад асли иҷозатномаи давлатии агентиро дар идора бубинад ва эътибори онро тавассути Хадамоти муҳоҷирати ҶТ тасдиқ намояд.',
        ],
        warningSigns: [
          'Набудани иҷозатномаи амалкунанда ё нишон додани акси хираи ҳуҷҷат дар телефон',
          'Муҳлати иҷозатнома гузашта ё ба номи дигар ширкат дода шудааст',
        ],
        practicalTips: [
          'Рақами бақайдгирӣ ва муҳлати амали иҷозатномаро дар Хадамоти муҳоҷират санҷед.',
          'Бо шахсони воқеии бе офис, ки худро «намояндаи агентӣ» муаррифӣ мекунанд, шартнома набандед.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Талаботи қонун оид ба иҷозатнома',
          'Қадамҳои санҷиши агентӣ',
          'Нишонаҳои миёнарави ғайрирасмӣ',
        ],
      },
      ru: {
        title: 'Проверка официальной лицензии агентств по трудоустройству за рубежом',
        summary:
          'Как убедиться в законности деятельности кадрового посредника перед заключением договора.',
        paragraphs: [
          'Согласно Закону РТ «О лицензировании отдельных видов деятельности», содействие в трудоустройстве граждан за пределами страны подлежит обязательному государственному лицензированию.',
          'Гражданин имеет право ознакомиться с оригиналом лицензии в офисе компании и подтвердить её действительность через Миграционную службу РТ.',
        ],
        warningSigns: [
          'Отсутствие оригинала лицензии или показ нечитаемой фотографии в мессенджере',
          'Истёкший срок действия лицензии либо несовпадение наименования компании',
        ],
        practicalTips: [
          'Сверьте номер и срок действия лицензии с перечнем Миграционной службы РТ.',
          'Не оформляйте документы с лицами, работающими без официального офиса.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Лицензионные требования закона',
          'Как проверить агентство',
          'Отказ от нелегальных посредников',
        ],
      },
      uz: {
        title: 'Xorijda ishga joylashtirish agentliklarining rasmiy litsenziyasini tekshirish',
        summary:
          'Qonunchilik talablari asosida xorijiy ishga joylashtirish agentligining haqiqiyligini qanday tekshirish mumkin.',
        paragraphs: [
          '«Ayrim faoliyat turlarini litsenziyalash to‘g‘risida»gi Tojikiston Respublikasi Qonuniga ko‘ra, fuqarolarni xorijda ish bilan ta’minlash bo‘yicha vositachilik litsenziyalanadigan faoliyatdir.',
          'Har bir fuqaro agentlik ofisida davlat litsenziyasining asl nusxasini ko‘rish va uning amaldaligini Migratsiya xizmati orqali tasdiqlatish huquqiga ega.',
        ],
        warningSigns: [
          'Litsenziyaning asl nusxasi yo‘qligi yoki telefonda noaniq rasm ko‘rsatilishi',
          'Litsenziya muddati tugagan yoki boshqa kompaniya nomiga berilgan bo‘lishi',
        ],
        practicalTips: [
          'Litsenziya raqami va amal qilish muddatini Migratsiya xizmati orqali tekshiring.',
          'Ofissiz ishlaydigan shaxslar bilan shartnoma tuzmang.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Litsenziya talablari',
          'Agentlikni tekshirish qadamlari',
          'Norasmiy vositachi belgilari',
        ],
      },
      en: {
        title: 'Verifying Official Licenses of Overseas Employment Agencies',
        summary:
          'How to verify that an overseas recruitment agency holds a valid state license under Tajikistan law.',
        paragraphs: [
          'Under the Law of Tajikistan "On Licensing of Certain Types of Activities," intermediation for overseas employment requires a valid state license.',
          'Prospective workers are entitled to inspect the original license at the agency’s office and confirm its validity with the Migration Service of Tajikistan.',
        ],
        warningSigns: [
          'No original license available, or only a blurry screenshot shown on a phone',
          'Expired license dates or mismatched company names',
        ],
        practicalTips: [
          'Confirm the license number and expiration date with the Migration Service.',
          'Avoid signing agreements with individuals operating without a registered office.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Licensing Law Requirements',
          'Agency Verification Steps',
          'Spotting Unlicensed Brokers',
        ],
      },
    },
  },
  {
    id: 15,
    slug: 'bilateral-employment-contract-clauses',
    sections: ['legal'],
    categoryLabel: {
      tg: 'Кодекси меҳнат',
      ru: 'Трудовой кодекс',
      uz: 'Mehnat kodeksi',
      en: 'Labor Code',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Кодекси меҳнати Ҷумҳурии Тоҷикистон',
    infographicTheme: 'contract',
    translations: {
      tg: {
        title: 'Шартномаи меҳнатии дутарафа: кадом бандҳо бояд ҳатман бошанд',
        summary:
          'Шартҳои ҳатмии шартномаи меҳнатӣ, ки ҳуқуқ ва амнияти коргарро муҳофизат мекунанд.',
        paragraphs: [
          'Тибқи Кодекси меҳнати Ҷумҳурии Тоҷикистон, шартномаи меҳнатӣ дар ду нусхаи баробарқиммат бо забони барои корманд фаҳмо тартиб дода шуда, як нусхаи он бояд дар дасти корманд бошад.',
          'Дар шартнома бояд номи пурраи корфармо, вазифа, суроғаи дақиқи ҷои кор, андозаи музди меҳнат, реҷаи кору истироҳат, кафолати суғурта ва шарти бекор кардани шартнома сабт гардад.',
        ],
        warningSigns: [
          'Имзо гузоштан ба варақи холии шартнома ё матне, ки бо забони нофаҳмо аст',
          'Дарҷ нашудани муҳлати пардохти маош ва суроғаи воқеӣ',
        ],
        practicalTips: [
          'Нусхаи имзошудаи худро бо муҳри расмӣ то анҷоми кор нигоҳ доред.',
          'Пеш аз имзо, ҳар як банди нофаҳморо бо ҳуқуқшинос машварат кунед.',
        ],
        videoDuration: '03:05',
        videoChapters: [
          '7 банди ҳатмии шартнома',
          'Талабот ба забон ва нусха',
          'Хатогиҳо ҳангоми имзо',
        ],
      },
      ru: {
        title: 'Двусторонний трудовой договор: какие пункты обязательны',
        summary:
          'Обязательные условия письменного трудового договора, защищающие работника от нарушений.',
        paragraphs: [
          'Согласно Трудовому кодексу РТ, договор составляется в двух экземплярах на понятном работнику языке, причём один подписанный экземпляр передаётся самому работнику.',
          'Документ должен содержать реквизиты работодателя, должность, адрес рабочего места, размер и сроки оплаты, режим труда и отдыха, условия страхования и расторжения.',
        ],
        warningSigns: [
          'Предложение подписать пустой бланк или текст на незнакомом языке',
          'Отсутствие точной суммы зарплаты и фактического адреса работы',
        ],
        practicalTips: [
          'Храните свой подписанный и заверенный печатью экземпляр договора.',
          'Переведите непонятные пункты у независимого специалиста до подписания.',
        ],
        videoDuration: '03:05',
        videoChapters: [
          'Обязательные пункты договора',
          'Язык и экземпляры документа',
          'Типичные ошибки при подписании',
        ],
      },
      uz: {
        title: 'Ikki tomonlama mehnat shartnomasi: qaysi bandlar majburiy bo‘lishi kerak',
        summary:
          'Ishchining huquqlari va xavfsizligini kafolatlaydigan yozma mehnat shartnomasining majburiy shartlari.',
        paragraphs: [
          'Tojikiston Respublikasi Mehnat kodeksiga ko‘ra, mehnat shartnomasi xodim uchun tushunarli tilda ikki nusxada tuzilib, imzolangan bir nusxasi xodim qo‘lida qolishi shart.',
          'Shartnomada ish beruvchining to‘liq nomi, lavozim, ish joyining aniq manzili, ish haqi miqdori va to‘lov muddati, ish va dam olish tartibi hamda sug‘urta kafolatlari ko‘rsatilishi kerak.',
        ],
        warningSigns: [
          'Bo‘sh varaqqa yoki tushunarsiz tildagi matnga imzo qo‘yishni so‘rash',
          'Maosh miqdori va haqiqiy ish manzilining ko‘rsatilmasligi',
        ],
        practicalTips: [
          'Muhrlangan va imzolangan o‘z nusxangizni ish tugaguniga qadar saqlang.',
          'Imzolashdan avval tushunarsiz bandlarni huquqshunos bilan maslahatlashing.',
        ],
        videoDuration: '03:05',
        videoChapters: [
          'Shartnomaning majburiy bandlari',
          'Til va nusxa talablari',
          'Imzolashdagi xatolar',
        ],
      },
      en: {
        title: 'Bilateral Employment Contracts: Mandatory Clauses to Check',
        summary:
          'Essential clauses required in a written employment contract to safeguard worker rights.',
        paragraphs: [
          'Under the Labor Code of Tajikistan, an employment contract must be executed in two copies in a language understood by the worker, with one signed copy retained by the worker.',
          'Mandatory clauses include the employer’s full legal name, job role, exact workplace address, wage rate and payment schedule, working hours, rest periods, insurance, and termination terms.',
        ],
        warningSigns: [
          'Requests to sign blank pages or text in an unfamiliar language',
          'Omission of exact wage figures or physical work location',
        ],
        practicalTips: [
          'Retain your signed and stamped copy of the contract throughout employment.',
          'Obtain an independent translation or legal review before signing.',
        ],
        videoDuration: '03:05',
        videoChapters: [
          'Mandatory Contract Terms',
          'Language & Copy Rights',
          'Pre-Signing Checks',
        ],
      },
    },
  },
  {
    id: 16,
    slug: 'restriction-of-movement-communication',
    sections: ['awareness', 'legal'],
    categoryLabel: {
      tg: 'Озодии шахс',
      ru: 'Свобода личности',
      uz: 'Shaxs erkinligi',
      en: 'Personal Freedom',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Кодекси ҷиноятии ҶТ, моддаи 130 ва 130¹',
    infographicTheme: 'shield',
    translations: {
      tg: {
        title: 'Маҳдуд кардани озодии ҳаракат ва муошират дар ҷои кор',
        summary:
          'Баҳодиҳии ҳуқуқӣ ба бастани дарҳо, гирифтани телефон ва назорати маҷбурии коргарон.',
        paragraphs: [
          'Маҳрумсозии ғайриқонунӣ аз озодӣ (моддаи 130 КҶ ҶТ) ва нигоҳдории маҷбурӣ бо мақсади истисмор (моддаи 130¹ КҶ ҶТ) ҷиноятҳои вазнин мебошанд.',
          'Корфармо ҳақ надорад баромадани коргарро пас аз анҷоми вақти корӣ манъ намояд, телефони ӯро мусодира кунад ё барои тарки ҷои кор монеа эҷод созад.',
        ],
        warningSigns: [
          'Қулф кардани дарҳои хобгоҳ ё сех аз берун',
          'Санҷиши паёмҳои телефонӣ ё манъи гуфтугӯ бо оила',
        ],
        practicalTips: [
          'Дар сурати эҳсоси хатари маҳрумшавӣ аз озодӣ фавран суроғаи дақиқро ба наздикон ирсол намоед.',
          'Дар хотир доред, ки ҳар як коргар ҳақ дорад шартномаро бекор карда, озодона биравад.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Моддаҳои 130 ва 130¹ КҶ ҶТ',
          'Шаклҳои назорати ғайриқонунӣ',
          'Роҳҳои амни муроҷиат',
        ],
      },
      ru: {
        title: 'Ограничение свободы передвижения и общения на рабочем месте',
        summary:
          'Правовая оценка запирания помещений, изъятия телефонов и незаконного удержания работников.',
        paragraphs: [
          'Незаконное лишение свободы (ст. 130 УК РТ) и удержание человека с целью эксплуатации (ст. 130¹ УК РТ) являются тяжкими уголовными преступлениями.',
          'Работодатель не вправе запрещать выход с территории после окончания смены, изымать мобильный телефон или контролировать личные звонки.',
        ],
        warningSigns: [
          'Запирание общежития или рабочего помещения снаружи',
          'Контроль личных сообщений или запрет на звонки родным',
        ],
        practicalTips: [
          'При угрозе удержания немедленно отправьте геолокацию или адрес доверенным лицам.',
          'Вы имеете законное право прекратить работу и обратиться в правоохранительные органы.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Статьи 130 и 130¹ УК РТ',
          'Формы незаконного контроля',
          'Безопасное обращение за помощью',
        ],
      },
      uz: {
        title: 'Ish joyida erkin harakatlanish va muloqotni cheklash',
        summary:
          'Eshiklarni qulflash, telefonni olib qo‘yish va ishchilarni majburan ushlab turishga huquqiy baho.',
        paragraphs: [
          'Ozodlikdan noqonuniy mahrum qilish (TR JK 130-modda) va ekspluatatsiya maqsadida ushlab turish (130¹-modda) og‘ir jinoyatlar hisoblanadi.',
          'Ish beruvchi ish vaqti tugagandan keyin xodimning chiqishini taqiqlashga, telefonini tortib olishga yoki shaxsiy muloqotini cheklashga haqli emas.',
        ],
        warningSigns: [
          'Yotoqxona yoki ish xonasi eshiklarining tashqaridan qulflanishi',
          'Telefon xabarlarini tekshirish yoki oila bilan gaplashishni taqiqlash',
        ],
        practicalTips: [
          'Erkinlik cheklanishi xavfi tug‘ilganda zudlik bilan aniq manzilni yaqinlaringizga yuboring.',
          'Siz qonuniy ravishda ishni to‘xtatish va huquqni muhofaza qilish organlariga murojaat qilish huquqiga egasiz.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'TR JK 130 va 130¹-moddalari',
          'Noqonuniy nazorat shakllari',
          'Xavfsiz murojaat yo‘llari',
        ],
      },
      en: {
        title: 'Restricting Freedom of Movement and Communication at Work',
        summary:
          'Legal assessment of locked facilities, phone confiscation, and unlawful confinement of workers.',
        paragraphs: [
          'Unlawful deprivation of liberty (Article 130 CC RT) and forced confinement for exploitation (Article 130¹ CC RT) are grave criminal offenses.',
          'No employer may lock workers inside premises after work hours, seize personal phones, or prohibit private family communication.',
        ],
        warningSigns: [
          'Dormitories or workshops locked from the outside',
          'Monitoring private phone messages or prohibiting calls home',
        ],
        practicalTips: [
          'Send your exact location or address to trusted contacts immediately if movement is restricted.',
          'You retain the legal right to leave abusive employment and report confinement.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Articles 130 & 130¹ CC RT',
          'Unlawful Control Tactics',
          'Safe Ways to Seek Help',
        ],
      },
    },
  },
  {
    id: 17,
    slug: 'threats-blackmail-psychological-pressure',
    sections: ['awareness', 'legal'],
    categoryLabel: {
      tg: 'Ҳифзи равонӣ',
      ru: 'Психологическая защита',
      uz: 'Ruhiy himoya',
      en: 'Psychological Safety',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Қонуни ҶТ № 1096 ва Кодекси ҷиноятии ҶТ',
    infographicTheme: 'shield',
    translations: {
      tg: {
        title: 'Истифодаи таҳдид, шантаж ва фишори равонӣ барои нигоҳ доштани шахс',
        summary:
          'Шарҳи усулҳои тарсонидан ва чаро таҳдиди ҷазо ё ифшои маълумот эътибори қонунӣ надорад.',
        paragraphs: [
          'Баъзан истисморгарон бе истифодаи зӯроварии ҷисмонӣ, танҳо тавассути таҳдиди хабар додан ба пулис оид ба «вазъи ҳуҷҷат», шантажи аксҳо ё тарсонидан нисбат ба оила шахсро зери итоат нигоҳ медоранд.',
          'Қонуни ҶТ № 1096 чунин фишори равониро ҳамчун воситаи маҷбурсозӣ эътироф мекунад ва ҷабрдидаро аз ҷавобгарӣ барои оқибатҳои фишор ҳифз менамояд.',
        ],
        warningSigns: [
          'Истифодаи тарси боздошт ё депортатсия барои хомӯш кардани коргар',
          'Таҳдиди паҳн кардани маълумоти шахсӣ дар сурати тарки кор',
        ],
        practicalTips: [
          'Дар хотир доред: шантажист аз муроҷиати шумо ба мақомоти расмӣ метарсад, на шумо.',
          'Паёмҳои таҳдидомезро нигоҳ доред ва ба мақомоти ҳифзи ҳуқуқ пешниҳод намоед.',
        ],
        videoDuration: '02:55',
        videoChapters: [
          'Фишори равонӣ ва шантаж',
          'Ҳимоя тибқи Қонуни № 1096',
          'Шикастани доми тарс',
        ],
      },
      ru: {
        title: 'Угрозы, шантаж и психологическое давление для удержания человека',
        summary:
          'Почему запугивание депортацией или шантаж являются незаконным принуждением.',
        paragraphs: [
          'Нередко эксплуататоры удерживают людей без физического насилия — через угрозы сдать полиции из-за проблем с документами, шантаж личными данными или запугивание семьи.',
          'Закон РТ № 1096 прямо относит психологическое давление и шантаж к средствам принуждения, обеспечивая пострадавшему защиту государства.',
        ],
        warningSigns: [
          'Манипуляция страхом проверки документов или депортации',
          'Угрозы распространить порочащую информацию при попытке уйти',
        ],
        practicalTips: [
          'Сохраняйте голосовые и текстовые сообщения с угрозами как доказательства.',
          'Обращайтесь за поддержкой в правоохранительные органы и консульства.',
        ],
        videoDuration: '02:55',
        videoChapters: [
          'Механизмы шантажа',
          'Защита по Закону № 1096',
          'Выход из-под давления',
        ],
      },
      uz: {
        title: 'Shaxsni ushlab turish uchun tahdid, shantaj va ruhiy bosimdan foydalanish',
        summary:
          'Qo‘rqitish va shantaj usullari hamda ularning Qonun bo‘yicha noqonuniy majburlash deb topilishi.',
        paragraphs: [
          'Ba’zan ekspluatatorlar jismoniy kuch ishlatmasdan ham — hujjat muammosi bilan politsiyaga topshirish tahdidi, shaxsiy ma’lumotlar bilan shantaj qilish yoki oilani qo‘rqitish orqali shaxsni bo‘ysundiradilar.',
          '1096-sonli Qonun bunday ruhiy bosimni majburlash vositasi deb tan oladi va jabrlanuvchini himoya qiladi.',
        ],
        warningSigns: [
          'Ishchini jim tutish uchun deportatsiya yoki hibsga olish bilan qo‘rqitish',
          'Ishdan ketmoqchi bo‘lganda shaxsiy ma’lumotlarni tarqatish tahdidi',
        ],
        practicalTips: [
          'Tahdidli yozishma va ovozli xabarlarni dalil sifatida saqlab qo‘ying.',
          'Huquqni muhofaza qilish organlari yoki konsullikdan yordam so‘rang.',
        ],
        videoDuration: '02:55',
        videoChapters: [
          'Ruhiy bosim va shantaj',
          '1096-sonli Qonun himoyasi',
          'Qo‘rquv tuzog‘idan chiqish',
        ],
      },
      en: {
        title: 'Use of Threats, Blackmail, and Psychological Pressure to Retain Victims',
        summary:
          'Understanding psychological coercion and why intimidation over legal status holds no authority.',
        paragraphs: [
          'Exploiters often maintain control without physical force by threatening to report workers to immigration authorities, blackmailing them with personal data, or intimidating their families.',
          'Tajikistan Law No. 1096 recognizes psychological pressure and blackmail as unlawful coercion and protects victims who seek help.',
        ],
        warningSigns: [
          'Exploiting fear of police or deportation to silence complaints',
          'Threats to leak private information if a worker attempts to leave',
        ],
        practicalTips: [
          'Preserve threatening text or voice messages as evidence.',
          'Remember that authorities distinguish trafficking victims from offenders and offer protection.',
        ],
        videoDuration: '02:55',
        videoChapters: [
          'Psychological Coercion Tactics',
          'Protections Under Law No. 1096',
          'Breaking Coercive Control',
        ],
      },
    },
  },
  {
    id: 18,
    slug: 'migrant-registration-official-rules',
    sections: ['awareness', 'legal'],
    categoryLabel: {
      tg: 'Қоидаҳои сабт',
      ru: 'Правила регистрации',
      uz: 'Ro‘yxatdan o‘tish',
      en: 'Registration Rules',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Хадамоти муҳоҷирати ҶТ',
    infographicTheme: 'migration',
    translations: {
      tg: {
        title: 'Ҳифзи муҳоҷирони меҳнатӣ ҳангоми сафар ба хориҷа ва қоидаҳои сабти расмӣ',
        summary:
          'Аҳамияти сабти саривақтии муҳоҷиратӣ ва санҷиши воқеии ҳуҷҷатҳои будубош.',
        paragraphs: [
          'Риояи муҳлатҳои қонунии бақайдгирӣ дар маҳалли будубош ва доштани иҷозатномаи расмии кор муҳоҷири меҳнатиро аз хатари вобастагӣ ва фишор эмин медорад.',
          'Шахсоне, ки худро «ҳалкунандаи мушкилоти сабт» муаррифӣ карда, ҳуҷҷатҳои сохта медиҳанд, шаҳрвандро ба вазъи осебпазирӣ мегузоранд.',
        ],
        warningSigns: [
          'Пешниҳоди сабти ном ба суроғае, ки коргар дар он зиндагӣ намекунад',
          'Рад кардани нишон додани расиди расмии бақайдгирӣ',
        ],
        practicalTips: [
          'Сабти номро танҳо дар мақомоти расмии муҳоҷират ё тавассути мизбони қонунӣ анҷом диҳед.',
          'Асли расиди сабти номро шахсан тафтиш ва нигоҳ доред.',
        ],
        videoDuration: '03:00',
        videoChapters: [
          'Тартиби қонунии сабти муҳоҷир',
          'Хатари сабти қалбакӣ',
          'Ҳифзи мақоми қонунӣ',
        ],
      },
      ru: {
        title: 'Защита трудовых мигрантов за рубежом и правила официальной регистрации',
        summary:
          'Значение своевременного миграционного учёта и проверки подлинности документов пребывания.',
        paragraphs: [
          'Соблюдение установленных сроков постановки на миграционный учёт и наличие законного разрешения на работу снижают уязвимость трудового мигранта перед шантажом.',
          'Обращение к нелегальным «посредникам по регистрации» часто приводит к получению фальшивых бланков и последующему давлению.',
        ],
        warningSigns: [
          'Оформление регистрации по фиктивному адресу без фактического проживания',
          'Отказ выдать официальное подтверждение постановки на учёт',
        ],
        practicalTips: [
          'Оформляйте регистрацию исключительно через уполномоченные государственные органы или официального работодателя.',
          'Проверяйте подлинность регистрационных документов по официальным каналам.',
        ],
        videoDuration: '03:00',
        videoChapters: [
          'Порядок официального учёта',
          'Риски фиктивной регистрации',
          'Сохранение законного статуса',
        ],
      },
      uz: {
        title: 'Xorijga chiqishda mehnat migrantlarini himoya qilish va rasmiy ro‘yxatga olish qoidalari',
        summary:
          'O‘z vaqtida migratsiya ro‘yxatidan o‘tish va yashash hujjatlarining haqiqiyligini tekshirishning ahamiyati.',
        paragraphs: [
          'Yashash joyida belgilangan muddatlarda ro‘yxatdan o‘tish va qonuniy ishlash ruxsatnomasiga ega bo‘lish mehnat migrantini bosim va shantaj xavfidan himoya qiladi.',
          'Soxta «ro‘yxatdan o‘tkazuvchi» vositachilar bergan qalbaki qog‘ozlar fuqaroni zaif ahvolga solib qo‘yadi.',
        ],
        warningSigns: [
          'Xodim amalda yashamaydigan manzilga ro‘yxatga qo‘yish taklifi',
          'Ro‘yxatga olinganlik haqidagi rasmiy tasdiqnomani bermaslik',
        ],
        practicalTips: [
          'Ro‘yxatdan o‘tishni faqat rasmiy davlat idoralari yoki qonuniy mezbon orqali bajaring.',
          'Ro‘yxatga olish hujjatining haqiqiyligini shaxsan tekshirib saqlang.',
        ],
        videoDuration: '03:00',
        videoChapters: [
          'Rasmiy ro‘yxatga olish tartibi',
          'Soxta ro‘yxat xavfi',
          'Qonuniy maqomni saqlash',
        ],
      },
      en: {
        title: 'Protecting Labor Migrants Abroad and Official Registration Rules',
        summary:
          'Why timely lawful registration and verifying residency documents shield migrants from coercion.',
        paragraphs: [
          'Observing statutory registration deadlines and holding valid work permits significantly reduce a migrant worker’s vulnerability to threats and extortion.',
          'Relying on informal registration brokers often results in counterfeit paperwork that traffickers later exploit for leverage.',
        ],
        warningSigns: [
          'Registering workers at addresses where they do not actually reside',
          'Withholding official receipts confirming registration',
        ],
        practicalTips: [
          'Complete registration solely through authorized state offices or verified hosts.',
          'Verify registration status through official government channels.',
        ],
        videoDuration: '03:00',
        videoChapters: [
          'Lawful Registration Rules',
          'Dangers of Fake Paperwork',
          'Maintaining Legal Status',
        ],
      },
    },
  },
  {
    id: 19,
    slug: 'document-copies-emergency-contacts-backup',
    sections: ['awareness'],
    categoryLabel: {
      tg: 'Омодагии сафар',
      ru: 'Подготовка к поездке',
      uz: 'Safar tayyorgarligi',
      en: 'Travel Readiness',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Вазорати корҳои хориҷии ҶТ',
    infographicTheme: 'migration',
    translations: {
      tg: {
        title: 'Таъмини амнияти нусхаҳои ҳуҷҷатҳо ва рақамҳои тамос пеш аз сафар',
        summary:
          'Тавсияҳои Вазорати корҳои хориҷии ҶТ оид ба захираи нусхаҳои ҳуҷҷатҳо ва тамосҳои консулӣ.',
        paragraphs: [
          'Пеш аз сафар ба хориҷа нусхаи шиноснома, шаҳодатномаи таваллуд, раводид, шартномаи корӣ ва чиптаҳоро ҳам дар шакли коғазӣ ва ҳам дар анбори рақамии муҳофизатшуда захира кунед.',
          'Рақамҳои телефони сафоратхона ё консулгарии Ҷумҳурии Тоҷикистонро дар кишвари мақсад на танҳо дар телефон, балки дар дафтарчаи шахсӣ навишта бо худ гиред.',
        ],
        warningSigns: [
          'Сафар бидуни доштани ягон нусхаи эҳтиётии ҳуҷҷат',
          'Надонистани суроғаи намояндагии дипломатии ҶТ дар кишвари қабулкунанда',
        ],
        practicalTips: [
          'Маҷмӯи нусхаҳои ҳуҷҷатҳо ва рақамҳои роҳбарони гурӯҳро ба оила супоред.',
          'Дар вазъияти гум шудани телефон, дафтарчаи коғазӣ ба шумо имкони тамос бо консулгариро медиҳад.',
        ],
        videoDuration: '02:35',
        videoChapters: [
          'Рӯйхати нусхаҳои ҳатмӣ',
          'Навишти рақамҳои консулӣ',
          'Захираи амни маълумот',
        ],
      },
      ru: {
        title: 'Сохранность копий документов и экстренных контактов перед поездкой',
        summary:
          'Рекомендации МИД РТ по резервному сохранению копий документов и контактов консульских учреждений.',
        paragraphs: [
          'Перед выездом за рубеж сделайте бумажные и защищённые цифровые копии паспорта, визы, трудового договора и билетов, оставив один комплект семье.',
          'Запишите телефоны и адрес посольства или консульства Республики Таджикистан в стране пребывания на бумажном носителе на случай утраты телефона.',
        ],
        warningSigns: [
          'Выезд без каких-либо резервных копий документов',
          'Отсутствие записанных контактов дипломатического представительства',
        ],
        practicalTips: [
          'Храните бумажную памятку с контактами отдельно от основного багажа.',
          'Регулярно сообщайте родственникам о смене места жительства или работы.',
        ],
        videoDuration: '02:35',
        videoChapters: [
          'Комплект резервных копий',
          'Контакты консульств МИД РТ',
          'Памятка путешественнику',
        ],
      },
      uz: {
        title: 'Safardan oldin hujjat nusxalari va aloqa raqamlari xavfsizligini ta’minlash',
        summary:
          'Tojikiston Respublikasi Tashqi ishlar vazirligining hujjat nusxalari va konsullik raqamlarini saqlash bo‘yicha tavsiyalari.',
        paragraphs: [
          'Xorijga chiqishdan avval pasport, viza, mehnat shartnomasi va chiptalarning qog‘oz hamda himoyalangan elektron nusxalarini tayyorlab, bir nusxasini oilangizga qoldiring.',
          'Boriladigan davlatdagi Tojikiston Respublikasi elchixonasi yoki konsulxonasining telefon raqami va manzilini telefon yo‘qolgan holatlar uchun alohida daftariga yozib oling.',
        ],
        warningSigns: [
          'Hujjatlarning zaxira nusxasisiz safarga chiqish',
          'Qabul qiluvchi davlatdagi diplomatik vakolatxona manzilini bilmaslik',
        ],
        practicalTips: [
          'Aloqa raqamlari yozilgan qog‘ozni asosiy yukdan alohida, xavfsiz joyda saqlang.',
          'Yashash yoki ish joyingiz o‘zgarsa, yaqinlaringizga xabar bering.',
        ],
        videoDuration: '02:35',
        videoChapters: [
          'Majburiy nusxalar ro‘yxati',
          'Konsullik raqamlarini saqlash',
          'Xavfsiz zaxira qoidalari',
        ],
      },
      en: {
        title: 'Securing Document Copies and Emergency Contacts Before Travel',
        summary:
          'Ministry of Foreign Affairs guidance on backing up key identity documents and consular contact details.',
        paragraphs: [
          'Before traveling abroad, prepare both paper and secure digital copies of your passport, visa, work contract, and tickets, leaving one complete set with your family.',
          'Write down the address and phone numbers of the Tajikistan embassy or consulate on paper in case your phone is lost or taken.',
        ],
        warningSigns: [
          'Departing without any backup copies of identification',
          'Not knowing how to reach Tajikistan’s diplomatic mission abroad',
        ],
        practicalTips: [
          'Keep a written contact card separate from your main luggage.',
          'Update family members whenever your workplace or housing address changes.',
        ],
        videoDuration: '02:35',
        videoChapters: [
          'Essential Document Backups',
          'Consular Contact Checklist',
          'Safe Storage Habits',
        ],
      },
    },
  },
  {
    id: 20,
    slug: 'sham-marriage-deception',
    sections: ['awareness', 'legal'],
    categoryLabel: {
      tg: 'Қонунгузории оила',
      ru: 'Семейное право',
      uz: 'Oila huquqi',
      en: 'Family Law',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Кодекси оилаи ҶТ ва Қонуни ҶТ № 1096',
    infographicTheme: 'family',
    translations: {
      tg: {
        title: 'Никоҳи сохта ва ваъдаи оиладоршавӣ ҳамчун роҳи фиреб ба хориҷа',
        summary:
          'Шинохти усулҳои фиреб зери ниқоби никоҳи сохта ё ваъдаи издивоҷ барои истисмори минбаъда.',
        paragraphs: [
          'Дар баъзе мавридҳо ҷинояткорон бо роҳи шиносоии онлайн, ваъдаи оиладоршавии фаврӣ ё ташкили никоҳи сохта барои «осон кардани сафар» қурбониёнро ба хориҷа бурда, сипас ба кори маҷбурӣ ё вобастагӣ дучор мекунанд.',
          'Тибқи Кодекси оилаи ҶТ, никоҳи бе мақсади барпо кардани оилаи воқеӣ беэътибор эътироф мегардад ва истифодаи он барои савдои одамон бо Қонуни ҶТ № 1096 таъқиб мешавад.',
        ],
        warningSigns: [
          'Исрор ба бастани никоҳи шитобкоронаи ғайрирасмӣ ё бо хориҷии ношинос',
          'Ваъдаи пардохти «маблағи калон» барои издивоҷи қалбакӣ',
        ],
        practicalTips: [
          'Ба пешниҳодҳои издивоҷи шитобкорона ё тиҷоратӣ бо мақсади сафар розӣ нашавед.',
          'Ҳама гуна асноди оилавӣ танҳо бо риояи расмии Кодекси оилаи ҶТ ба расмият дароварда шавад.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Хатари никоҳи сохта',
          'Таъсири ҳуқуқӣ тибқи Кодекси оила',
          'Роҳҳои пешгирӣ',
        ],
      },
      ru: {
        title: 'Фиктивный брак и ложные обещания семьи как способ обманного вывоза',
        summary:
          'Как распознать мошеннические схемы под видом брака для дальнейшей эксплуатации за границей.',
        paragraphs: [
          'Преступники нередко используют онлайн-знакомства, поспешные обещания брака или оформление фиктивного союза под предлогом «упрощённого выезда», после чего человек оказывается в зависимости.',
          'По Семейному кодексу РТ фиктивный брак признаётся недействительным, а его использование для вовлечения в эксплуатацию преследуется по Закону № 1096.',
        ],
        warningSigns: [
          'Настойчивые призывы к срочному заключению брака с малознакомым человеком',
          'Обещание денежного вознаграждения за оформление фиктивного брака',
        ],
        practicalTips: [
          'Отказывайтесь от предложений вступить в фиктивный брак ради выезда или заработка.',
          'Советуйтесь с семьёй и юристами перед оформлением любых брачных документов.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Схема фиктивного брака',
          'Нормы Семейного кодекса РТ',
          'Меры предосторожности',
        ],
      },
      uz: {
        title: 'Soxta nikoh va oila qurish va’dasi — xorijga aldab olib chiqish usuli sifatida',
        summary:
          'Keyinchalik ekspluatatsiya qilish maqsadida soxta nikoh yoki turmush qurish va’dasi ortidagi firibgarlikni aniqlash.',
        paragraphs: [
          'Jinoyatchilar ko‘pincha onlayn tanishuv, shoshilinch turmush qurish va’dasi yoki «safarni osonlashtirish» uchun soxta nikoh tuzish orqali fuqarolarni xorijga olib chiqib, qaramlikka soladilar.',
          'Tojikiston Respublikasi Oila kodeksiga ko‘ra, haqiqiy oila qurish maqsadisiz tuzilgan nikoh haqiqiy emas deb topiladi va bundan odam savdosida foydalanish 1096-sonli Qonun bilan ta’qib qilinadi.',
        ],
        warningSigns: [
          'Notanish shaxs bilan zudlik bilan nikohdan o‘tishga qistash',
          'Soxta nikoh rasmiylashtirish uchun katta pul mukofoti va’da qilish',
        ],
        practicalTips: [
          'Safar yoki pul uchun soxta nikoh tuzish takliflarini qat’iyan rad eting.',
          'Har qanday oilaviy hujjatlarni rasmiylashtirishdan oldin yaqinlaringiz va huquqshunos bilan maslahatlashing.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Soxta nikoh xavfi',
          'Oila kodeksi me’yorlari',
          'Oldini olish choralari',
        ],
      },
      en: {
        title: 'Sham Marriages and False Promises of Marriage as Trafficking Deception',
        summary:
          'Recognizing schemes that use marriage promises or sham unions to traffic individuals abroad.',
        paragraphs: [
          'Traffickers sometimes use online romance, rushed marriage proposals, or sham marriage arrangements framed as "easy migration," leading victims into coercion once abroad.',
          'Under the Family Code of Tajikistan, a sham marriage entered without genuine family intent is void, and using it for exploitation is prosecuted under Law No. 1096.',
        ],
        warningSigns: [
          'Pressure to enter a rushed marriage with an unfamiliar person',
          'Payments offered in exchange for signing a marriage registration',
        ],
        practicalTips: [
          'Reject any offer of a sham marriage for migration or financial gain.',
          'Consult trusted family and legal counsel before signing marital paperwork.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Sham Marriage Risks',
          'Family Code Provisions',
          'Safe Decision-Making',
        ],
      },
    },
  },
];
