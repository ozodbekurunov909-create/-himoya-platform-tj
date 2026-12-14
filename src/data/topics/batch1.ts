import type {EducationalTopic} from '../../types/domain';

export const BATCH_1_TOPICS: readonly EducationalTopic[] = [
  {
    id: 1,
    slug: 'concept-human-trafficking',
    sections: ['awareness', 'legal'],
    categoryLabel: {
      tg: 'Асосҳои ҳуқуқӣ',
      ru: 'Правовые основы',
      uz: 'Huquqiy asoslar',
      en: 'Legal Foundations',
    },
    publishedDate: '13.12.2026',
    officialSource:
      'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 1',
    infographicTheme: 'shield',
    translations: {
      tg: {
        title: 'Мафҳуми савдои одамон ва шаклҳои асосии он',
        summary:
          'Шарҳи расмии мафҳуми савдои одамон тибқи қонунгузории Ҷумҳурии Тоҷикистон ва фарқи он аз муҳоҷирати қонунӣ.',
        paragraphs: [
          'Тибқи моддаи 1 Қонуни Ҷумҳурии Тоҷикистон № 1096, савдои одамон ҷалб, интиқол, супурдан, пинҳон кардан ё қабул кардани одамон бо истифодаи таҳдид, зӯроварӣ, маҷбуркунӣ, фиреб, сӯиистифода аз ваколат ё вазъи осебпазирӣ бо мақсади истисмор мебошад.',
          'Истисмор на танҳо хариду фурӯши ошкоро, балки истифодаи меҳнати маҷбурӣ, истисмори шаҳвонӣ, ғуломӣ, гадоии маҷбурӣ ва гирифтани ғайриқонунии узвҳои баданро низ дар бар мегирад. Розигии аввалияи ҷабрдида, агар тавассути фиреб ё фишор ба даст омада бошад, эътибори ҳуқуқӣ надорад.',
        ],
        warningSigns: [
          'Пешниҳоди кор бидуни тавзеҳи шароити воқеии меҳнат ва суроғаи дақиқ',
          'Кӯшиши ҷудо кардани шахс аз оила ва маҳдуд кардани алоқаи телефонӣ',
          'Талаби супоридани шиноснома барои «расмикунонӣ» ё «кафолат»',
        ],
        practicalTips: [
          'Пеш аз сафар номи ширкат, рақами иҷозатнома ва суроғаи дақиқи ҷои корро санҷед.',
          'Нусхаи шиноснома ва суроғаи будубошро ба аъзои боэътимоди оила гузоред.',
        ],
        videoDuration: '03:20',
        videoChapters: [
          'Таърифи қонунии савдои одамон',
          'Шаклҳои асосии истисмор',
          'Ҳифзи ибтидоии шаҳрвандон',
        ],
      },
      ru: {
        title: 'Понятие торговли людьми и её основные формы',
        summary:
          'Официальное определение торговли людьми по законодательству Республики Таджикистан и отличие от законной миграции.',
        paragraphs: [
          'Согласно статье 1 Закона Республики Таджикистан № 1096, торговлей людьми признаётся вербовка, перевозка, передача, укрывательство или получение людей путём угрозы силой, принуждения, обмана или злоупотребления уязвимым положением в целях эксплуатации.',
          'Эксплуатация включает принудительный труд, сексуальную эксплуатацию, подневольное состояние, принудительное попрошайничество и незаконное изъятие органов. Первоначальное согласие пострадавшего, полученное обманом или давлением, не имеет юридической силы.',
        ],
        warningSigns: [
          'Предложение работы без точного адреса и письменного договора',
          'Попытки изолировать человека от семьи и ограничить связь',
          'Требование передать паспорт «на хранение» или «для оформления»',
        ],
        practicalTips: [
          'Проверяйте лицензию посредника и официальные реквизиты работодателя заранее.',
          'Оставляйте копии документов и маршрут поездки доверенным родственникам.',
        ],
        videoDuration: '03:20',
        videoChapters: [
          'Законодательное определение',
          'Основные формы эксплуатации',
          'Базовые меры самозащиты',
        ],
      },
      uz: {
        title: 'Odam savdosi tushunchasi va uning asosiy shakllari',
        summary:
          'Tojikiston Respublikasi qonunchiligiga ko‘ra odam savdosining rasmiy ta’rifi va qonuniy mehnat migratsiyasidan farqi.',
        paragraphs: [
          'Tojikiston Respublikasining 1096-sonli Qonuni 1-moddasiga ko‘ra, odam savdosi — ekspluatatsiya qilish maqsadida tahdid, kuch ishlatish, majburlash, aldash yoki ojiz ahvoldan foydalanish orqali odamlarni yollash, tashish, topshirish, yashirish yoki qabul qilishdir.',
          'Ekspluatatsiya majburiy mehnat, jinsiy ekspluatatsiya, qullik, majburiy tilanchilik va a’zolarni noqonuniy olishni o‘z ichiga oladi. Agar rozilik aldash yoki bosim ostida olingan bo‘lsa, u huquqiy kuchga ega bo‘lmaydi.',
        ],
        warningSigns: [
          'Aniq manzil va yozma shartnomasiz ish taklif qilinishi',
          'Shaxsni oilasidan ajratish va aloqani cheklashga urinish',
          'Pasportni «rasmiylashtirish» bahonasida olib qo‘yish',
        ],
        practicalTips: [
          'Safardan oldin vositachi kompaniya litsenziyasi va ish joyi manzilini tekshiring.',
          'Hujjatlar nusxasini va safar yo‘nalishini yaqinlaringizga qoldiring.',
        ],
        videoDuration: '03:20',
        videoChapters: [
          'Qonuniy ta’rif',
          'Ekspluatatsiyaning asosiy turlari',
          'Dastlabki himoya choralari',
        ],
      },
      en: {
        title: 'Understanding Human Trafficking and Its Main Forms',
        summary:
          'Official legal definition of human trafficking under Republic of Tajikistan legislation and how it differs from lawful migration.',
        paragraphs: [
          'Under Article 1 of Tajikistan Law No. 1096, human trafficking encompasses the recruitment, transportation, transfer, harboring, or receipt of persons by threat, force, coercion, deception, or abuse of vulnerability for the purpose of exploitation.',
          'Exploitation includes forced labor, sexual exploitation, servitude, forced begging, and unlawful organ removal. Any apparent consent obtained through deception or pressure has no legal validity.',
        ],
        warningSigns: [
          'Job offers lacking a clear physical address or written contract',
          'Attempts to isolate a worker from family and restrict phone access',
          'Demands to surrender a passport for "safekeeping" or "registration"',
        ],
        practicalTips: [
          'Verify recruitment agency licenses and employer details before traveling.',
          'Leave copies of identification documents and travel details with trusted family members.',
        ],
        videoDuration: '03:20',
        videoChapters: [
          'Legal Definition',
          'Core Forms of Exploitation',
          'Initial Safety Measures',
        ],
      },
    },
  },
  {
    id: 2,
    slug: 'criminal-code-130-1',
    sections: ['legal'],
    categoryLabel: {
      tg: 'Кодекси ҷиноятӣ',
      ru: 'Уголовный кодекс',
      uz: 'Jinoyat kodeksi',
      en: 'Criminal Code',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Кодекси ҷиноятии Ҷумҳурии Тоҷикистон, моддаи 130¹',
    infographicTheme: 'justice',
    translations: {
      tg: {
        title: 'Ҷавобгарии ҷиноятӣ барои савдои одамон (Моддаи 130¹ КҶ ҶТ)',
        summary:
          'Шарҳи меъёрҳои Кодекси ҷиноятии ҶТ оид ба таъқиби ҷинояткорон ва ҳолатҳои вазнинкунандаи ҷазо.',
        paragraphs: [
          'Моддаи 130¹ Кодекси ҷиноятии Ҷумҳурии Тоҷикистон барои хариду фурӯши одамон ва дигар муомилоти ғайриқонунӣ нисбат ба инсон, инчунин ҷалб, интиқол ё нигоҳдории шахс бо мақсади истисмор ҷазои қатъии ҷиноятӣ муқаррар намудааст.',
          'Ҳангоми содир шудани ҷиноят нисбат ба ду ё зиёда шахсон, гурӯҳи муташаккил, бо сӯиистифода аз мақоми хизматӣ ё бо интиқоли ҷабрдида аз сарҳади давлатӣ ҷавобгарӣ ба таври назаррас шадидтар мегардад.',
        ],
        warningSigns: [
          'Талаб барои убури ғайрирасмии сарҳад ё истифодаи ҳуҷҷатҳои қалбакӣ',
          'Иштироки миёнаравони беном дар интиқоли коргарон',
        ],
        practicalTips: [
          'Ҳама гуна пешниҳоди ғайриқонунӣ ё фишорро бо зикри сана ва маълумоти дақиқ сабт намоед.',
          'Дар сурати ошкор шудани аломати ҷиноят фавран ба мақомоти ҳифзи ҳуқуқ муроҷиат кунед.',
        ],
        videoDuration: '03:05',
        videoChapters: [
          'Мазмуни моддаи 130¹ КҶ ҶТ',
          'Ҳолатҳои вазнинкунанда',
          'Тартиби муроҷиат ба тафтишот',
        ],
      },
      ru: {
        title: 'Уголовная ответственность за торговлю людьми (ст. 130¹ УК РТ)',
        summary:
          'Разъяснение норм Уголовного кодекса РТ о преследовании виновных и отягчающих обстоятельствах.',
        paragraphs: [
          'Статья 130¹ Уголовного кодекса Республики Таджикистан устанавливает строгую уголовную ответственность за куплю-продажу человека, вербовку, перевозку или укрывательство с целью эксплуатации.',
          'Совершение преступления в отношении двух и более лиц, организованной группой, с использованием служебного положения или перемещением через государственную границу влечёт более суровое наказание.',
        ],
        warningSigns: [
          'Призывы пересекать границу вне официальных пунктов пропуска',
          'Анонимные посредники без зарегистрированного юридического лица',
        ],
        practicalTips: [
          'Фиксируйте факты давления, номера телефонов и переписку для передачи правоохранительным органам.',
          'Немедленно обращайтесь в органы внутренних дел или прокуратуру при угрозе.',
        ],
        videoDuration: '03:05',
        videoChapters: [
          'Содержание статьи 130¹ УК РТ',
          'Отягчающие обстоятельства',
          'Обращение в органы правопорядка',
        ],
      },
      uz: {
        title: 'Odam savdosi uchun jinoiy javobgarlik (TR JK 130¹-modda)',
        summary:
          'Tojikiston Respublikasi Jinoyat kodeksida belgilangan jinoiy ta’qib va jazoni og‘irlashtiruvchi holatlar sharhi.',
        paragraphs: [
          'Tojikiston Respublikasi Jinoyat kodeksining 130¹-moddasi odamlarni sotish, yollash, tashish yoki ekspluatatsiya qilish maqsadida yashirish uchun qat’iy jinoiy jazo belgilaydi.',
          'Jinoyat ikki yoki undan ortiq shaxsga nisbatan, uyushgan guruh tomonidan, xizmat mavqeidan foydalangan holda yoki davlat chegarasidan olib o‘tish bilan sodir etilsa, javobgarlik yanada kuchaytiriladi.',
        ],
        warningSigns: [
          'Davlat chegarasini noqonuniy kesib o‘tishga undash',
          'Rasmiy ro‘yxatdan o‘tmagan noma’lum vositachilar faoliyati',
        ],
        practicalTips: [
          'Tahdid va bosim holatlarini sana va aniq tafsilotlari bilan qayd etib boring.',
          'Xavf tug‘ilganda zudlik bilan huquqni muhofaza qilish organlariga murojaat qiling.',
        ],
        videoDuration: '03:05',
        videoChapters: [
          '130¹-modda mazmuni',
          'Og‘irlashtiruvchi holatlar',
          'Huquqni muhofaza qilish organlariga murojaat',
        ],
      },
      en: {
        title: 'Criminal Liability for Human Trafficking (Article 130¹ CC RT)',
        summary:
          'Overview of Tajikistan Criminal Code provisions governing prosecution and aggravating circumstances.',
        paragraphs: [
          'Article 130¹ of the Criminal Code of the Republic of Tajikistan establishes strict criminal liability for buying, selling, recruiting, transporting, or harboring a person for exploitation.',
          'Penalties increase substantially when the offense involves multiple victims, an organized group, abuse of official position, or cross-border transfer.',
        ],
        warningSigns: [
          'Pressure to cross national borders outside official checkpoints',
          'Anonymous brokers operating without verifiable registration',
        ],
        practicalTips: [
          'Preserve dates, messages, and contact details related to suspicious offers.',
          'Contact law enforcement or prosecutors immediately if coercion occurs.',
        ],
        videoDuration: '03:05',
        videoChapters: [
          'Article 130¹ Overview',
          'Aggravating Factors',
          'Reporting to Authorities',
        ],
      },
    },
  },
  {
    id: 3,
    slug: 'forced-labor-exploitation',
    sections: ['awareness'],
    categoryLabel: {
      tg: 'Истисмори меҳнатӣ',
      ru: 'Трудовая эксплуатация',
      uz: 'Mehnat ekspluatatsiyasi',
      en: 'Labor Exploitation',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Кодекси меҳнати Ҷумҳурии Тоҷикистон ва Қонуни ҶТ № 1096',
    infographicTheme: 'contract',
    translations: {
      tg: {
        title: 'Истисмори меҳнатӣ ва кори маҷбурӣ дар муҳити кор',
        summary:
          'Чӣ тавр меҳнати маҷбуриро дар сохтмон, кишоварзӣ ва хидматрасонӣ сари вақт шинохтан мумкин аст.',
        paragraphs: [
          'Меҳнати маҷбурӣ вақте рух медиҳад, ки корманд зери таҳдиди ҷазо, нигоҳдории маош ё мусодираи ҳуҷҷатҳо маҷбур ба иҷрои коре мешавад, ки ихтиёран розӣ нашудааст.',
          'Тибқи Кодекси меҳнати ҶТ, ҳар як коргар ҳуқуқ ба шароити бехатари кор, рӯзи кории муқарраршуда, истироҳат ва пардохти саривақтии музди меҳнат дорад.',
        ],
        warningSigns: [
          'Таъхири тӯлонии маош бо баҳонаҳои доимӣ',
          'Кор дар соатҳои ғайримеъёрӣ бидуни истироҳат ва шароити бехатарӣ',
          'Тарсонидан бо «ихроҷ» ё «ҷаримаҳои беасос» ҳангоми талаби маош',
        ],
        practicalTips: [
          'Талаб кунед, ки соати кор, андозаи маош ва тартиби пардохт дар шартномаи хаттӣ сабт шаванд.',
          'Аз суратҳисоби бонкӣ ё расидҳои расмии пардохти маош истифода баред.',
        ],
        videoDuration: '02:55',
        videoChapters: [
          'Фарқи меҳнати қонунӣ аз маҷбурӣ',
          'Ҳуқуқҳои меҳнатии коргар',
          'Чораҳои муҳофизатӣ',
        ],
      },
      ru: {
        title: 'Трудовая эксплуатация и принудительный труд',
        summary:
          'Как вовремя распознать принудительный труд на стройках, в сельском хозяйстве и сфере услуг.',
        paragraphs: [
          'Принудительный труд возникает тогда, когда работника заставляют работать под угрозой наказания, невыплаты заработка или удержания документов без его добровольного согласия.',
          'Согласно Трудовому кодексу РТ, каждый работник имеет право на безопасные условия труда, нормированный рабочий день, отдых и своевременную оплату.',
        ],
        warningSigns: [
          'Систематическая задержка зарплаты под надуманными предлогами',
          'Чрезмерная продолжительность смены без выходных и средств защиты',
          'Запугивание депортацией или незаконными штрафами при требовании оплаты',
        ],
        practicalTips: [
          'Требуйте фиксации графика работы и размера оплаты в письменном договоре.',
          'Сохраняйте расчётные листки, переводы или письменные подтверждения выплат.',
        ],
        videoDuration: '02:55',
        videoChapters: [
          'Признаки принудительного труда',
          'Трудовые гарантии',
          'Действия при нарушении прав',
        ],
      },
      uz: {
        title: 'Mehnat ekspluatatsiyasi va majburiy mehnat',
        summary:
          'Qurilish, qishloq xo‘jaligi va xizmat ko‘rsatish sohalarida majburiy mehnatni o‘z vaqtida aniqlash.',
        paragraphs: [
          'Majburiy mehnat — ishchini jazo tahdidi, ish haqini bermaslik yoki hujjatlarni ushlab qolish orqali ixtiyorsiz ishlashga majbur qilishdir.',
          'Tojikiston Respublikasi Mehnat kodeksiga ko‘ra, har bir xodim xavfsiz mehnat sharoitlari, belgilangan ish vaqti, dam olish va o‘z vaqtida maosh olish huquqiga ega.',
        ],
        warningSigns: [
          'Turli bahonalar bilan oylik maoshni uzoq vaqt kechiktirish',
          'Dam olishsiz va texnika xavfsizligisiz me’yordan ortiq ishlash',
          'Haq talab qilganda «deportatsiya» yoki asossiz jarima bilan qo‘rqitish',
        ],
        practicalTips: [
          'Ish soati, maosh miqdori va to‘lov tartibi yozma shartnomada aks etishini talab qiling.',
          'To‘lov kvitansiyalari yoki bank o‘tkazmalari tarixini saqlab boring.',
        ],
        videoDuration: '02:55',
        videoChapters: [
          'Majburiy mehnat belgilari',
          'Mehnat huquqlari',
          'Himoya choralari',
        ],
      },
      en: {
        title: 'Labor Exploitation and Forced Labor Indicators',
        summary:
          'How to recognize forced labor early across construction, agriculture, and service workplaces.',
        paragraphs: [
          'Forced labor occurs when workers are compelled to work under threat of penalty, withheld wages, or document confiscation without genuine voluntary consent.',
          'Under the Labor Code of Tajikistan, every worker is entitled to safe working conditions, regulated hours, rest periods, and timely payment.',
        ],
        warningSigns: [
          'Repeatedly delayed wages under shifting excuses',
          'Excessive shifts without rest days or protective equipment',
          'Threats of deportation or arbitrary fines when wages are requested',
        ],
        practicalTips: [
          'Insist that working hours, pay rates, and schedules appear in a written contract.',
          'Keep bank transfer records or written receipts of wage payments.',
        ],
        videoDuration: '02:55',
        videoChapters: [
          'Forced Labor Indicators',
          'Statutory Worker Rights',
          'Protective Steps',
        ],
      },
    },
  },
  {
    id: 4,
    slug: 'passport-confiscation-illegal',
    sections: ['awareness', 'legal'],
    categoryLabel: {
      tg: 'Ҳифзи ҳуҷҷатҳо',
      ru: 'Защита документов',
      uz: 'Hujjatlar himoyasi',
      en: 'Document Protection',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Қонуни ҶТ № 1096 ва Кодекси ҷиноятии ҶТ',
    infographicTheme: 'shield',
    translations: {
      tg: {
        title: 'Гирифтани шиноснома ва ҳуҷҷатҳои шахсӣ — амали ғайриқонунӣ',
        summary:
          'Чаро касе ҳақ надорад шиносномаи шуморо ба гарав гирад ва дар чунин маврид чӣ бояд кард.',
        paragraphs: [
          'Шиноснома моликияти давлат ва ҳуҷҷати тасдиқкунандаи шахсияти шаҳрванд аст. Ҳеҷ як корфармо, миёнарав ё ширкат ҳуқуқ надорад шиносномаро ҳамчун «гарав» барои иҷрои кор ё пардохти қарз нигоҳ дорад.',
          'Нигоҳдории маҷбурии ҳуҷҷатҳо яке аз маъмултарин усулҳои назорат ва маҳдуд кардани озодии ҳаракати ҷабрдидагони савдои одамон ба шумор меравад.',
        ],
        warningSigns: [
          'Дархости супоридани асли шиноснома дар фурудгоҳ ё рӯзи аввали кор',
          'Рад кардани баргардонидани ҳуҷҷатҳо бо баҳонаи «хароҷоти сафар»',
        ],
        practicalTips: [
          'Танҳо нусхаи шиносномаро пешниҳод кунед; асли ҳуҷҷатро ҳамеша назди худ нигоҳ доред.',
          'Нусхаҳои рақамии шиноснома ва раводидро дар почтаи электронии муҳофизатшудаи худ захира намоед.',
        ],
        videoDuration: '02:40',
        videoChapters: [
          'Мақоми қонунии шиноснома',
          'Усулҳои фиреб ҳангоми гирифтани ҳуҷҷат',
          'Тартиби бозпасгирӣ ва муроҷиат',
        ],
      },
      ru: {
        title: 'Изъятие паспорта и личных документов — незаконное действие',
        summary:
          'Почему никто не вправе удерживать ваш паспорт в залог и как действовать при подобном требовании.',
        paragraphs: [
          'Паспорт является основным документом, удостоверяющим личность гражданина. Ни работодатель, ни посредник не вправе забирать оригинал паспорта в качестве «гарантии» или обеспечения долга.',
          'Незаконное удержание документов — один из ключевых механизмов контроля и ограничения свободы передвижения при торговле людьми.',
        ],
        warningSigns: [
          'Требование отдать оригинал паспорта сразу по прибытии',
          'Отказ вернуть документ под предлогом компенсации дорожных расходов',
        ],
        practicalTips: [
          'Передавайте для оформления только копию, сохраняя оригинал паспорта при себе.',
          'Храните защищённые электронные копии всех документов в личном доступе.',
        ],
        videoDuration: '02:40',
        videoChapters: [
          'Правовой статус паспорта',
          'Типичные уловки удержания',
          'Алгоритм защиты',
        ],
      },
      uz: {
        title: 'Pasport va shaxsiy hujjatlarni olib qo‘yish — noqonuniy harakat',
        summary:
          'Nega hech kim pasportingizni garov sifatida ushlab turishga haqli emas va bunday vaziyatda qanday yo‘l tutish kerak.',
        paragraphs: [
          'Pasport fuqaroning shaxsini tasdiqlovchi rasmiy hujjatdir. Hech bir ish beruvchi yoki vositachi pasportning asl nusxasini «kafolat» yoki qarz evaziga olib qo‘yish huquqiga ega emas.',
          'Hujjatlarni majburan ushlab turish odam savdosida shaxsning erkin harakatlanishini cheklashning eng keng tarqalgan usulidir.',
        ],
        warningSigns: [
          'Yetib kelishi bilanoq pasportning asl nusxasini topshirishni talab qilish',
          '«Yo‘l xarajatini qoplash» bahonasida hujjatni qaytarishdan bosh tortish',
        ],
        practicalTips: [
          'Rasmiylashtirish uchun faqat nusxa bering, asl pasportni doimo o‘zingizda saqlang.',
          'Hujjatlarning xavfsiz elektron nusxasini o‘zingizning shaxsiy zaxirangizda saqlang.',
        ],
        videoDuration: '02:40',
        videoChapters: [
          'Pasportning huquqiy maqomi',
          'Hujjatni olib qo‘yish hiylalari',
          'Himoyalanish tartibi',
        ],
      },
      en: {
        title: 'Passport Confiscation Is Unlawful',
        summary:
          'Why no employer or broker may hold your passport as collateral and how to safeguard your identity documents.',
        paragraphs: [
          'A passport is official state-issued identification. No employer, recruiter, or broker has the legal right to confiscate or retain an original passport as "security" or debt collateral.',
          'Withholding identity documents is one of the primary control mechanisms used to restrict movement in human trafficking cases.',
        ],
        warningSigns: [
          'Demands to hand over your original passport upon arrival',
          'Refusal to return documents until travel expenses are repaid',
        ],
        practicalTips: [
          'Provide copies only when legally required and keep your original passport on your person.',
          'Store encrypted digital copies of your passport and visa in your personal account.',
        ],
        videoDuration: '02:40',
        videoChapters: [
          'Legal Status of Passports',
          'Common Confiscation Tactics',
          'Recovery & Reporting',
        ],
      },
    },
  },
  {
    id: 5,
    slug: 'child-trafficking-prevention',
    sections: ['awareness', 'legal'],
    categoryLabel: {
      tg: 'Ҳифзи кӯдакон',
      ru: 'Защита детей',
      uz: 'Bolalar himoyasi',
      en: 'Child Protection',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Кодекси ҷиноятии ҶТ, моддаи 167 ва Қонуни ҶТ № 1096',
    infographicTheme: 'family',
    translations: {
      tg: {
        title: 'Пешгирии савдои кӯдакон ва ҳифзи ҳуқуқҳои ноболиғон',
        summary:
          'Муҳофизати қонунии ноболиғон аз истисмори меҳнатӣ, гадоии маҷбурӣ ва супурдани ғайриқонунӣ.',
        paragraphs: [
          'Кодекси ҷиноятии ҶТ (моддаи 167) ва Қонуни ҶТ № 1096 барои савдои ноболиғон ва истифодаи кӯдакон дар меҳнати вазнин ё гадоӣ ҷавобгарии шадид пешбинӣ менамоянд.',
          'Волидайн ва парасторон набояд кӯдаконро бо шахсони ношинос ё бидуни назорати расмӣ барои «кор», «таҳсил» ё нигоҳубини муваққатӣ ба минтақаҳои дигар фиристанд.',
        ],
        warningSigns: [
          'Пешниҳоди васигии ғайрирасмӣ ё «кӯмаки молӣ» ба оилаҳои ниёзманд дар ивази кӯдак',
          'Ҷалби ноболиғон ба корҳои шабона ва хидматрасонии беназорат',
        ],
        practicalTips: [
          'Сафари кӯдак танҳо бо розигии расмии нотариалии волидайн ва таҳти назорати боэътимод сурат гирад.',
          'Дар бораи ҳолатҳои истисмори ноболиғон фавран ба мақомоти корҳои дохилӣ ва ҳифзи ҳуқуқи кӯдак хабар диҳед.',
        ],
        videoDuration: '03:10',
        videoChapters: [
          'Қонунгузорӣ оид ба ҳифзи ноболиғон',
          'Хатарҳои пинҳонӣ барои кӯдакон',
          'Нақши оила ва мактаб',
        ],
      },
      ru: {
        title: 'Предотвращение торговли детьми и защита прав несовершеннолетних',
        summary:
          'Правовая защита детей от трудовой эксплуатации, принудительного попрошайничества и незаконной передачи.',
        paragraphs: [
          'Статья 167 УК РТ и Закон № 1096 устанавливают повышенную ответственность за торговлю несовершеннолетними и вовлечение детей в эксплуатацию.',
          'Родители и законные представители не должны передавать детей малознакомым лицам под предлогом «учёбы», «работы» или временного попечения без официального оформления.',
        ],
        warningSigns: [
          'Предложения финансовой помощи нуждающейся семье в обмен на передачу ребёнка',
          'Привлечение подростков к неформальному ночному труду без договора',
        ],
        practicalTips: [
          'Любая поездка несовершеннолетнего должна сопровождаться официальными документами и постоянной связью.',
          'Сообщайте о фактах эксплуатации детей в органы внутренних дел и комиссии по правам ребёнка.',
        ],
        videoDuration: '03:10',
        videoChapters: [
          'Правовые гарантии для детей',
          'Скрытые риски',
          'Ответственность семьи',
        ],
      },
      uz: {
        title: 'Bolalar savdosining oldini olish va voyaga yetmaganlarni himoya qilish',
        summary:
          'Voyaga yetmaganlarni majburiy mehnat, tilanchilik va noqonuniy topshirishdan qonuniy himoya qilish.',
        paragraphs: [
          'Tojikiston Respublikasi Jinoyat kodeksining 167-moddasi va 1096-sonli Qonun voyaga yetmaganlar savdosi hamda ularni ekspluatatsiyaga jalb etish uchun og‘ir javobgarlikni belgilaydi.',
          'Ota-onalar bolalarni «o‘qish», «ish» yoki vaqtincha qarab turish bahonasida notanish shaxslarga rasmiy nazoratsiz topshirmasliklari shart.',
        ],
        warningSigns: [
          'Muhtoj oilaga bola evaziga moliyaviy yordam yoki noqonuniy vasiylik taklif qilish',
          'O‘smirlarni shartnomasiz tungi yoki og‘ir ishlarga jalb etish',
        ],
        practicalTips: [
          'Bolaning safari faqat rasmiy notarial ruxsatnoma va ishonchli nazorat ostida bo‘lishi kerak.',
          'Voyaga yetmaganlar ekspluatatsiyasi holatlari haqida darhol ichki ishlar organlariga xabar bering.',
        ],
        videoDuration: '03:10',
        videoChapters: [
          'Bolalar huquqini himoya qilish',
          'Yashirin xavflar',
          'Oila mas’uliyati',
        ],
      },
      en: {
        title: 'Preventing Child Trafficking and Protecting Minors',
        summary:
          'Legal safeguards protecting minors from forced labor, coerced begging, and unlawful custody transfers.',
        paragraphs: [
          'Article 167 of the Criminal Code of Tajikistan and Law No. 1096 establish heightened penalties for trafficking minors and exploiting children.',
          'Parents and guardians must never entrust children to unfamiliar intermediaries under promises of "education," "jobs," or informal care.',
        ],
        warningSigns: [
          'Offers of financial relief to vulnerable families in exchange for custody of a child',
          'Recruiting adolescents into informal overnight or hazardous work',
        ],
        practicalTips: [
          'Ensure minors travel only with formal notarized authorization and verified supervision.',
          'Report suspected child exploitation immediately to police and child protection authorities.',
        ],
        videoDuration: '03:10',
        videoChapters: [
          'Legal Protections for Minors',
          'Hidden Risks',
          'Family & Community Vigilance',
        ],
      },
    },
  },
  {
    id: 6,
    slug: 'sexual-exploitation-prevention',
    sections: ['awareness'],
    categoryLabel: {
      tg: 'Пешгирии истисмор',
      ru: 'Профилактика эксплуатации',
      uz: 'Ekspluatatsiyani oldini olish',
      en: 'Exploitation Prevention',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Қонуни ҶТ № 1096 ва Кодекси ҷиноятии ҶТ, моддаи 130¹',
    infographicTheme: 'shield',
    translations: {
      tg: {
        title: 'Пешгирии ҷалби фиребомез ба истисмори шаҳвонӣ',
        summary:
          'Шинохти пешниҳодҳои қалбакӣ дар соҳаи меҳмондорӣ, моделсозӣ ва корҳои хонагӣ.',
        paragraphs: [
          'Ҷинояткорон аксар вақт зери ниқоби кор дар меҳмонхонаҳо, тарабхонаҳо, оҷонсиҳои моделӣ ё нигоҳубини оилавӣ қурбониёнро ҷалб намуда, баъд аз расидан шароити корро тағйир медиҳанд.',
          'Ҳама гуна маҷбурсозӣ ба амалҳои шаҳвонӣ тавассути таҳдид, қарзи сунъӣ ё нигоҳдории ҳуҷҷатҳо ҷинояти вазнин буда, ҷабрдида комилан таҳти ҳимояи қонун қарор дорад.',
        ],
        warningSigns: [
          'Талаби фиристодани аксҳои шахсӣ барои «қабул ба кори меҳмонхона»',
          'Пинҳон доштани номи воқеии корфармо ва макони будубош',
        ],
        practicalTips: [
          'Бо ширкатҳое, ки номи пурра, иҷозатнома ва шартномаи шаффоф пешниҳод намекунанд, ҳамкорӣ накунед.',
          'Пеш аз сафар рақами тамоси намояндагии дипломатии ҶТ-ро дар кишвари мақсад сабт кунед.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Усулҳои ниқобпӯшии ҷалбкунандагон',
          'Меъёрҳои бехатарӣ',
          'Дастрасӣ ба кӯмаки махфӣ',
        ],
      },
      ru: {
        title: 'Предотвращение обманного вовлечения в сексуальную эксплуатацию',
        summary:
          'Распознавание фиктивных вакансий в сфере гостеприимства, модельного бизнеса и домашнего труда.',
        paragraphs: [
          'Злоумышленники нередко маскируют вербовку под вакансии в отелях, ресторанах, модельных агентствах или домашнем уходе, резко меняя условия после переезда.',
          'Любое принуждение посредством шантажа, искусственного долга или изъятия документов является тяжким преступлением, а пострадавший полностью защищён законом.',
        ],
        warningSigns: [
          'Требование личных фотографий якобы для «отбора на работу в отеле»',
          'Сокрытие точного названия организации и адреса проживания',
        ],
        practicalTips: [
          'Отказывайтесь от предложений без официального договора и проверенных реквизитов.',
          'Сохраняйте контакты консульства РТ до выезда за границу.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Маскировка фиктивных вакансий',
          'Правила проверки',
          'Конфиденциальная помощь',
        ],
      },
      uz: {
        title: 'Jinsiy ekspluatatsiyaga aldab jalb qilishning oldini olish',
        summary:
          'Mehmonxona, modellik va uy xizmatchiligi niqobi ostidagi soxta ish takliflarini aniqlash.',
        paragraphs: [
          'Jinoyatchilar ko‘pincha mehmonxona, restoran, modellik agentligi yoki uy ishlari niqobi ostida odamlarni yollab, manzilga borgach shartlarni keskin o‘zgartiradilar.',
          'Tahdid, sun’iy qarz yoki hujjatlarni olib qo‘yish orqali har qanday majburlash og‘ir jinoyat hisoblanadi va jabrlanuvchi qonun himoyasida bo‘ladi.',
        ],
        warningSigns: [
          '«Mehmonxona ishiga qabul» bahonasida shaxsiy suratlar talab qilish',
          'Ish beruvchining haqiqiy nomi va yashash manzilini sir saqlash',
        ],
        practicalTips: [
          'To‘liq rekvizitlar va shaffof shartnoma bermaydigan takliflarni rad eting.',
          'Safar oldidan borilayotgan davlatdagi Tojikiston konsulligi raqamlarini yozib oling.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Soxta vakansiyalar uslubi',
          'Tekshirish mezonlari',
          'Maxfiy yordam olish',
        ],
      },
      en: {
        title: 'Preventing Deceptive Recruitment into Sexual Exploitation',
        summary:
          'Identifying fraudulent recruitment disguised as hospitality, modeling, or domestic care work.',
        paragraphs: [
          'Traffickers frequently disguise recruitment behind offers in hotels, restaurants, modeling agencies, or domestic assistance, abruptly altering conditions after arrival.',
          'Coercion through blackmail, fabricated debt, or withheld documents is a serious crime, and victims remain protected under law.',
        ],
        warningSigns: [
          'Requests for personal photographs for "hospitality screening"',
          'Withholding the real company name and residential address',
        ],
        practicalTips: [
          'Decline offers that lack verifiable company registration and clear contracts.',
          'Record the contact details of Tajikistan’s diplomatic mission before departure.',
        ],
        videoDuration: '02:50',
        videoChapters: [
          'Disguised Recruitment Tactics',
          'Verification Steps',
          'Confidential Support',
        ],
      },
    },
  },
  {
    id: 7,
    slug: 'safe-labor-migration-preparation',
    sections: ['awareness'],
    categoryLabel: {
      tg: 'Муҳоҷирати бехатар',
      ru: 'Безопасная миграция',
      uz: 'Xavfsiz migratsiya',
      en: 'Safe Migration',
    },
    publishedDate: '13.12.2026',
    officialSource:
      'Хадамоти муҳоҷирати Вазорати меҳнат, муҳоҷират ва шуғли аҳолии ҶТ',
    infographicTheme: 'migration',
    translations: {
      tg: {
        title: 'Муҳоҷирати бехатари меҳнатӣ: омодагии пеш аз сафар',
        summary:
          'Қадамҳои ҳатмӣ барои шаҳрвандоне, ки барои кори мавсимӣ ё доимӣ ба хориҷа сафар мекунанд.',
        paragraphs: [
          'Пеш аз сафар ба хориҷа шаҳрванд бояд қоидаҳои вуруд, будубош, гирифтани иҷозатномаи корӣ (патент ё раводиди меҳнатӣ) ва талаботи сабти номи кишвари қабулкунандаро дақиқ омӯзад.',
          'Муроҷиат ба марказҳои машваратии Хадамоти муҳоҷирати ҶТ пеш аз сафар ба пешгирии хатогиҳои ҳуҷҷатӣ ва фиреби миёнаравон мусоидат мекунад.',
        ],
        warningSigns: [
          'Ваъдаи кори расмӣ бо раводиди сайёҳӣ',
          'Пешниҳоди сафар бидуни доштани маблағи эҳтиётӣ барои бозгашт',
        ],
        practicalTips: [
          'Ибораҳои асосии ҳуқуқӣ ва рақамҳои фаврии кишвари мақсадро пешакӣ омӯзед.',
          'Ҳатман шартномаи суғуртаи тиббӣ ва чиптаи бозгашт ё захираи молиявӣ дошта бошед.',
        ],
        videoDuration: '03:15',
        videoChapters: [
          'Омодагии ҳуҷҷатӣ пеш аз сафар',
          'Нақши Хадамоти муҳоҷират',
          'Амнияти молиявӣ ва тиббӣ',
        ],
      },
      ru: {
        title: 'Безопасная трудовая миграция: подготовка перед поездкой',
        summary:
          'Обязательные шаги для граждан, выезжающих на сезонную или постоянную работу за рубеж.',
        paragraphs: [
          'Перед выездом за границу необходимо изучить правила въезда, пребывания, оформления разрешения на работу и миграционного учёта в стране назначения.',
          'Консультация в подразделениях Миграционной службы РТ помогает избежать ошибок с документами и защититься от недобросовестных посредников.',
        ],
        warningSigns: [
          'Обещание официального трудоустройства по туристической визе',
          'Поездка без финансового резерва на обратную дорогу',
        ],
        practicalTips: [
          'Заранее узнайте экстренные номера и адрес консульства РТ в стране пребывания.',
          'Оформите медицинскую страховку и сохраните резерв средств на возвращение.',
        ],
        videoDuration: '03:15',
        videoChapters: [
          'Подготовка документов',
          'Консультации Миграционной службы',
          'Финансовая и правовая безопасность',
        ],
      },
      uz: {
        title: 'Xavfsiz mehnat migratsiyasi: safardan oldingi tayyorgarlik',
        summary:
          'Xorijga mavsumiy yoki doimiy ishga ketayotgan fuqarolar uchun majburiy tayyorgarlik qadamlari.',
        paragraphs: [
          'Xorijga chiqishdan avval fuqaro borilayotgan mamlakatning kirish, yashash, ishlash ruxsatnomasi va ro‘yxatdan o‘tish qoidalarini aniq o‘rganishi lozim.',
          'Safardan oldin Tojikiston Respublikasi Migratsiya xizmati maslahat markazlariga murojaat qilish hujjat xatolari va vositachilar aldovidan himoya qiladi.',
        ],
        warningSigns: [
          'Turistik viza bilan rasmiy ishga joylashish va’dasi',
          'Qaytish chiptasi yoki zaxira mablag‘isiz yo‘lga chiqish',
        ],
        practicalTips: [
          'Boriladigan mamlakatdagi favqulodda raqamlar va konsullik manzilini oldindan yozib oling.',
          'Tibbiy sug‘urta va qaytish uchun moliyaviy zaxiraga ega bo‘ling.',
        ],
        videoDuration: '03:15',
        videoChapters: [
          'Safar oldi hujjat tayyorgarligi',
          'Migratsiya xizmati maslahatlari',
          'Moliyaviy va tibbiy xavfsizlik',
        ],
      },
      en: {
        title: 'Safe Labor Migration: Pre-Departure Preparation',
        summary:
          'Essential preparation steps for citizens traveling abroad for seasonal or long-term employment.',
        paragraphs: [
          'Before departing abroad, travelers must verify entry rules, residency registration requirements, and lawful work-permit procedures in the destination country.',
          'Consulting Tajikistan Migration Service centers prior to departure helps prevent documentation errors and deceptive recruitment.',
        ],
        warningSigns: [
          'Promises of formal employment on a tourist visa',
          'Traveling without emergency reserve funds for return travel',
        ],
        practicalTips: [
          'Note emergency service numbers and Tajikistan embassy contacts before departure.',
          'Carry valid health insurance and secure emergency return funds.',
        ],
        videoDuration: '03:15',
        videoChapters: [
          'Document Readiness',
          'Migration Service Guidance',
          'Financial & Health Safeguards',
        ],
      },
    },
  },
  {
    id: 8,
    slug: 'trafficking-vs-smuggling',
    sections: ['legal'],
    categoryLabel: {
      tg: 'Таҳлили ҳуқуқӣ',
      ru: 'Правовой анализ',
      uz: 'Huquqiy tahlil',
      en: 'Legal Analysis',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Қонуни ҶТ № 1096 ва Кодекси ҷиноятии ҶТ',
    infographicTheme: 'justice',
    translations: {
      tg: {
        title: 'Тафовути савдои одамон аз интиқоли ғайриқонунии муҳоҷирон',
        summary:
          'Шарҳи ҳуқуқии фарқиятҳои калидӣ байни ин ду ҷиноят ва мақоми ҳифзи ҷабрдидагон.',
        paragraphs: [
          'Гарчанде дар баъзе ҳолатҳо интиқоли ғайриқонунии муҳоҷирон ва савдои одамон бо ҳам алоқаманд ба назар мерасанд, фарқи асосӣ дар мавҷудияти мақсади истисмор ва идомаи назорати маҷбурӣ бар шахс мебошад.',
          'Қурбонии савдои одамон, бар хилофи созмондиҳандаи ҷиноят, ҳамчун шахси зарардида эътироф гардида, ба кӯмаки махсуси давлатӣ ва ҳифзи ҳуқуқӣ ҳақ дорад.',
        ],
        warningSigns: [
          'Убури пинҳонии сарҳад, ки баъдан ба қарздорӣ ва меҳнати маҷбурӣ меорад',
          'Пешниҳоди хизматрасонии ғайриқонунии «бе раводид ва бе сабт»',
        ],
        practicalTips: [
          'Ҳангоми сафар танҳо аз роҳҳои расмии сарҳадӣ ва ҳуҷҷатҳои қонунӣ истифода баред.',
          'Агар дар натиҷаи фиреб ба вазъи вобастагӣ афтода бошед, ба мақомоти ваколатдор муроҷиат намоед.',
        ],
        videoDuration: '02:45',
        videoChapters: [
          'Меъёрҳои тафовути ҳуқуқӣ',
          'Мақоми ҷабрдида',
          'Оқибатҳои убури ғайрирасмӣ',
        ],
      },
      ru: {
        title: 'Различие между торговлей людьми и незаконным ввозом мигрантов',
        summary:
          'Юридическое разъяснение ключевых отличий и правового статуса пострадавшего лица.',
        paragraphs: [
          'Хотя оба деяния нарушают закон, главным признаком торговли людьми выступает цель дальнейшей эксплуатации и установление контроля над человеком путём обмана или принуждения.',
          'Пострадавший от торговли людьми признаётся жертвой преступления и имеет право на государственную защиту и специализированную помощь.',
        ],
        warningSigns: [
          'Нелегальное пересечение границы, переходящее в долговую кабалу',
          'Предложения «обойти официальный контроль» за вознаграждение',
        ],
        practicalTips: [
          'Используйте исключительно официальные пункты пропуска и законные визы.',
          'При возникновении принуждения немедленно обращайтесь за правовой защитой.',
        ],
        videoDuration: '02:45',
        videoChapters: [
          'Правовые критерии разграничения',
          'Статус потерпевшего',
          'Риски нелегальных маршрутов',
        ],
      },
      uz: {
        title: 'Odam savdosi va migrantlarni noqonuniy olib o‘tish o‘rtasidagi farq',
        summary:
          'Ikkala jinoyat o‘rtasidagi asosiy huquqiy farqlar va jabrlanuvchining himoya maqomi sharhi.',
        paragraphs: [
          'Ba’zan o‘xshash ko‘rinsa-da, odam savdosining asosiy belgisi — shaxsni aldash yoki majburlash orqali keyinchalik ekspluatatsiya qilish va ustidan nazorat o‘rnatishdir.',
          'Odam savdosidan jabr ko‘rgan shaxs jinoyat qurboni sifatida e’tirof etilib, davlat himoyasi va maxsus yordam olish huquqiga ega bo‘ladi.',
        ],
        warningSigns: [
          'Chegaradan yashirincha o‘tib, keyinchalik qarz qulligiga tushib qolish',
          '«Vizasiz va ro‘yxatsiz» noqonuniy xizmatlar taklif etilishi',
        ],
        practicalTips: [
          'Safar davomida faqat rasmiy chegara o‘tish punktlari va qonuniy hujjatlardan foydalaning.',
          'Aldov natijasida qaram ahvolga tushib qolsangiz, vakolatli organlarga murojaat qiling.',
        ],
        videoDuration: '02:45',
        videoChapters: [
          'Huquqiy farqlash mezonlari',
          'Jabrlanuvchi maqomi',
          'Norasmiy yo‘llar xavfi',
        ],
      },
      en: {
        title: 'Distinguishing Human Trafficking from Migrant Smuggling',
        summary:
          'Legal explanation of the key differences between these crimes and victim protection status.',
        paragraphs: [
          'While both involve serious legal violations, human trafficking is defined by ongoing exploitation and coercive control over a person, whereas smuggling ends upon illicit border entry.',
          'A trafficking victim is legally recognized as an injured party entitled to state protection and specialized assistance.',
        ],
        warningSigns: [
          'Irregular border crossings that transition into debt bondage',
          'Brokers offering to bypass official border or registration controls',
        ],
        practicalTips: [
          'Use only official border crossings and valid travel authorization.',
          'Seek legal protection immediately if you are subjected to coercion.',
        ],
        videoDuration: '02:45',
        videoChapters: [
          'Legal Distinctions',
          'Victim Recognition',
          'Risks of Irregular Routes',
        ],
      },
    },
  },
  {
    id: 9,
    slug: 'victim-legal-status-guarantees',
    sections: ['legal'],
    categoryLabel: {
      tg: 'Ҳуқуқи ҷабрдида',
      ru: 'Права пострадавшего',
      uz: 'Jabrlanuvchi huquqlari',
      en: 'Victim Rights',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Қонуни ҶТ № 1096, моддаи 15',
    infographicTheme: 'shelter',
    translations: {
      tg: {
        title: 'Мақоми ҳуқуқии ҷабрдида ва кафолатҳои аввалияи давлатӣ',
        summary:
          'Муқаррароти моддаи 15 Қонуни ҶТ № 1096 оид ба шинохти ҷабрдида ва таъмини амнияти ӯ.',
        paragraphs: [
          'Мутобиқи моддаи 15 Қонуни ҶТ № 1096, шахсе, ки аз савдои одамон зарар дидааст, новобаста аз розигии ӯ ба ҳамкорӣ дар тафтишоти пешакӣ, ҳуқуқ ба ҳимояи аввалияи давлатӣ дорад.',
          'Давлат ва мақомоти ваколатдор бехатарии ҷисмонии ҷабрдида, мусоидат ба барқарорсозии ҳуҷҷатҳои гумшуда ва эҳтироми шаъну шарафи инсонии ӯро кафолат медиҳанд.',
        ],
        warningSigns: [
          'Фишори атрофиён барои пинҳон кардани ҳодиса бо баҳонаи «шармандагӣ»',
          'Тарс аз мақомот бо сабаби гум шудани шиноснома',
        ],
        practicalTips: [
          'Надоштани шиноснома дар ҳолати истисмор монеаи гирифтани кӯмаки расмӣ намебошад.',
          'Ба мақомоти ҳифзи ҳуқуқ ё марказҳои расмии дастгирӣ озодона муроҷиат намоед.',
        ],
        videoDuration: '03:00',
        videoChapters: [
          'Моддаи 15 Қонуни ҶТ № 1096',
          'Барқарорсозии ҳуҷҷатҳо',
          'Таъмини амнияти шахсӣ',
        ],
      },
      ru: {
        title: 'Правовой статус пострадавшего и первичные государственные гарантии',
        summary:
          'Положения статьи 15 Закона РТ № 1096 о признании статуса пострадавшего и защите безопасности.',
        paragraphs: [
          'В соответствии со статьёй 15 Закона РТ № 1096 лицо, пострадавшее от торговли людьми, имеет право на первичную государственную защиту независимо от согласия на участие в следственных действиях.',
          'Уполномоченные органы обеспечивают физическую безопасность пострадавшего, содействие в восстановлении документов и уважение человеческого достоинства.',
        ],
        warningSigns: [
          'Попытки окружения заставить замолчать о преступлении',
          'Страх обращения за помощью из-за отсутствия документов',
        ],
        practicalTips: [
          'Утрата паспорта в результате эксплуатации не лишает права на государственную защиту.',
          'Обращайтесь в официальные органы или центры поддержки населения.',
        ],
        videoDuration: '03:00',
        videoChapters: [
          'Статья 15 Закона № 1096',
          'Восстановление документов',
          'Гарантии безопасности',
        ],
      },
      uz: {
        title: 'Jabrlanuvchining huquqiy maqomi va dastlabki davlat kafolatlari',
        summary:
          'Tojikiston Respublikasining 1096-sonli Qonuni 15-moddasi asosida jabrlanuvchini himoya qilish kafolatlari.',
        paragraphs: [
          '1096-sonli Qonunning 15-moddasiga muvofiq, odam savdosidan jabrlangan shaxs tergov bilan hamkorlik qilishga roziligidan qat’i nazar dastlabki davlat himoyasiga haqlidir.',
          'Vakolatli organlar jabrlanuvchining jismoniy xavfsizligini ta’minlash, yo‘qolgan hujjatlarini tiklash va insoniy sha’nini hurmat qilishni kafolatlaydi.',
        ],
        warningSigns: [
          'Voqeani yashirishga undash yoki «uyat» bahonasida bosim o‘tkazish',
          'Hujjat yo‘qolgani sababli rasmiy idoralarga murojaat qilishdan qo‘rqish',
        ],
        practicalTips: [
          'Ekspluatatsiya paytida pasportni yo‘qotish rasmiy yordam olishga to‘sqinlik qilmaydi.',
          'Huquqni muhofaza qilish organlari yoki rasmiy qo‘llab-quvvatlash markazlariga murojaat qiling.',
        ],
        videoDuration: '03:00',
        videoChapters: [
          '1096-sonli Qonun 15-moddasi',
          'Hujjatlarni tiklash',
          'Xavfsizlik kafolatlari',
        ],
      },
      en: {
        title: 'Legal Status of Victims and Initial State Guarantees',
        summary:
          'Provisions of Article 15 of Tajikistan Law No. 1096 on victim recognition and personal security.',
        paragraphs: [
          'Under Article 15 of Tajikistan Law No. 1096, any person harmed by human trafficking is entitled to primary state protection regardless of whether they immediately participate in criminal proceedings.',
          'State authorities guarantee physical safety, assistance in restoring lost documents, and full respect for human dignity.',
        ],
        warningSigns: [
          'Social pressure to stay silent out of fear or stigma',
          'Fear of seeking help due to missing identity documents',
        ],
        practicalTips: [
          'Losing your passport during exploitation does not bar you from receiving official protection.',
          'Contact accredited authorities or support centers openly.',
        ],
        videoDuration: '03:00',
        videoChapters: [
          'Law No. 1096 Article 15',
          'Document Restoration',
          'Personal Security',
        ],
      },
    },
  },
  {
    id: 10,
    slug: 'early-warning-red-flags',
    sections: ['awareness'],
    categoryLabel: {
      tg: 'Аломатҳои хатар',
      ru: 'Признаки риска',
      uz: 'Xavf belgilari',
      en: 'Warning Signs',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Дастурамали профилактикии «ҲИМОЯ» ва ВКД ҶТ',
    infographicTheme: 'shield',
    translations: {
      tg: {
        title: 'Аломатҳои аввалини хатар дар муҳити кор ва зист',
        summary:
          'Маҷмӯи нишонаҳои огоҳкунанда, ки ба шаҳрвандон барои пешгирии вазъияти хатарнок кӯмак мекунанд.',
        paragraphs: [
          'Шинохти бармаҳали нишонаҳои хатар имкон медиҳад, ки шаҳрванд пеш аз афтодан ба доми вобастагӣ қарори дуруст қабул кунад. Агар корфармо ё миёнарав суроғаи дақиқро пинҳон дорад, шартномаро ба таъхир андозад ё алоқа бо наздиконро маҳдуд созад, ин огоҳии ҷиддӣ аст.',
          'Муҳити бехатар ҳамеша бо шаффофият, ҳуҷҷатҳои расмӣ, озодии ҳаракат ва дастрасии бемамониат ба телефон тавсиф меёбад.',
        ],
        warningSigns: [
          'Ҷойгиркунии коргарон дар биноҳои баста бо назорати берунӣ',
          'Тағйир додани шарти кор ва музди меҳнат пас аз расидан ба макон',
          'Таъсиси монеа барои гуфтугӯи мустақил бо оила',
        ],
        practicalTips: [
          'Калимаи рамзии бехатариро бо аъзои оила пешакӣ мувофиқа намоед.',
          'Ҳангоми дидани се ва зиёда аломати хатар фавран ҷои хатарнокро тарк кунед ё ба мақомот хабар диҳед.',
        ],
        videoDuration: '03:00',
        videoChapters: [
          '5 нишонаи асосии хатар',
          'Таъсири назорати равонӣ',
          'Нақшаи амали бехатар',
        ],
      },
      ru: {
        title: 'Первые признаки опасности на работе и в быту',
        summary:
          'Совокупность тревожных сигналов, помогающих вовремя распознать опасную ситуацию.',
        paragraphs: [
          'Раннее выявление признаков риска помогает вовремя отказаться от небезопасного предложения. Скрытие точного адреса, затягивание подписания договора и ограничение общения с близкими являются серьёзными сигналами опасности.',
          'Законная занятость всегда предполагает прозрачные документы, свободу передвижения и беспрепятственную связь с семьёй.',
        ],
        warningSigns: [
          'Размещение работников в закрытых помещениях под охраной',
          'Резкое изменение условий труда и оплаты после переезда',
          'Препятствование свободному телефонному общению с родными',
        ],
        practicalTips: [
          'Договоритесь с семьёй о простом кодовом слове на случай опасности.',
          'При появлении нескольких тревожных признаков немедленно обратитесь за помощью.',
        ],
        videoDuration: '03:00',
        videoChapters: [
          'Ключевые сигналы риска',
          'Ограничение свободы',
          'План безопасных действий',
        ],
      },
      uz: {
        title: 'Ish va yashash joyidagi dastlabki xavf belgilari',
        summary:
          'Fuqarolarga xavfli vaziyatga tushib qolmaslik uchun yordam beradigan ogohlantiruvchi belgilar majmui.',
        paragraphs: [
          'Xavf belgilarini erta aniqlash fuqaroni qaramlik tuzog‘iga tushishdan asraydi. Ish beruvchi aniq manzilni yashirsa, shartnomani paysalga solsa yoki oila bilan aloqani cheklasa, bu jiddiy ogohlantirishdir.',
          'Xavfsiz ish muhiti har doim shaffof hujjatlar, erkin harakatlanish va telefon orqali bemalol muloqot qilish imkoniyati bilan ajralib turadi.',
        ],
        warningSigns: [
          'Ishchilarni tashqi nazorat ostidagi yopiq binolarda saqlash',
          'Manzilga yetib borgach ish sharti va maoshni o‘zgartirish',
          'Oila a’zolari bilan mustaqil gaplashishga to‘sqinlik qilish',
        ],
        practicalTips: [
          'Yaqinlaringiz bilan xavf tug‘ilganda aytiladigan maxfiy so‘zni kelishib oling.',
          'Bir nechta xavf belgisi sezilganda darhol xavfli joyni tark eting yoki yordam so‘rang.',
        ],
        videoDuration: '03:00',
        videoChapters: [
          'Asosiy xavf belgilari',
          'Ruhiy va jismoniy cheklovlar',
          'Xavfsiz harakat rejasi',
        ],
      },
      en: {
        title: 'Early Warning Signs in Workplace and Living Environments',
        summary:
          'Key red flags that help individuals identify and exit unsafe situations before exploitation escalates.',
        paragraphs: [
          'Recognizing red flags early empowers individuals to act before becoming trapped. Concealed workplace addresses, delayed written contracts, and restricted communication with family are major warning signs.',
          'Lawful employment guarantees transparent documentation, freedom of movement, and unrestricted communication.',
        ],
        warningSigns: [
          'Housing workers in locked or guarded premises',
          'Changing job duties or pay immediately upon arrival',
          'Blocking private phone conversations with family members',
        ],
        practicalTips: [
          'Agree on a simple safety code word with family members before traveling.',
          'Leave unsafe situations promptly or contact trusted authorities when multiple warning signs appear.',
        ],
        videoDuration: '03:00',
        videoChapters: [
          'Core Warning Signs',
          'Movement & Contact Restrictions',
          'Safe Action Plan',
        ],
      },
    },
  },
];
