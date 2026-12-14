import type {EducationalTopic} from '../../types/domain';

export const BATCH_3_TOPICS: readonly EducationalTopic[] = [
  {
    id: 21,
    slug: 'free-legal-medical-psychological-aid',
    sections: ['legal', 'awareness'],
    categoryLabel: {
      tg: 'Ҳуқуқ ва кӯмаки ҷабрдида',
      ru: 'Права и помощь пострадавшим',
      uz: 'Huquq va jabrlanuvchilarga yordam',
      en: 'Victim Rights & Support',
    },
    publishedDate: '13.12.2026',
    officialSource:
      'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 16',
    infographicTheme: 'shelter',
    translations: {
      tg: {
        title: 'Ҳуқуқи ҷабрдидагони савдои одамон ба кӯмаки ройгони ҳуқуқӣ, тиббӣ ва равонӣ',
        summary:
          'Кафолати қонунии дастрасии ройгон ба хизматрасониҳои аввалияи тиббӣ, дастгирии равонӣ ва ёрии ҳуқуқӣ барои шаҳрвандони зарардида.',
        paragraphs: [
          'Мутобиқи моддаи 16 Қонуни ҶТ № 1096, шахсоне, ки қурбонии савдои одамон эътироф шудаанд, ҳуқуқ доранд аз лаҳзаи ошкор гардидан ба кӯмаки тиббии таъҷилӣ, машварати равонӣ ва ёрии ҳуқуқии ройгон дастрасӣ пайдо намоянд.',
          'Расонидани кӯмак бо риояи пурраи шаъну шарафи инсонӣ ва бидуни вобастагӣ аз омодагии ҷабрдида барои шоҳидӣ додан бар зидди гумонбарон амалӣ карда мешавад.',
        ],
        warningSigns: [
          'Маҳрум кардани шахс аз дастрасӣ ба муоинаи тиббӣ ё доруворӣ',
          'Таҳдид кардан ба шахси осебдида, ки муроҷиат ба табиб ё ҳуқуқшинос боиси ҳабс мешавад',
          'Талаб кардани маблағ аз ҷониби миёнаравҳо барои хидматҳои кафолатдодаи давлат',
        ],
        practicalTips: [
          'Барои дарёфти роҳхат ба марказҳои дастгирӣ ба мақомоти ваколатдори давлатӣ муроҷиат намоед.',
          'Ҳангоми муоинаи тиббӣ тамоми нишонаҳои осеб ва фишори равониро дақиқ қайд кунед.',
        ],
        videoDuration: '03:45',
        videoChapters: [
          'Кафолатҳои моддаи 16 Қонуни № 1096',
          'Намудҳои кӯмаки ройгони тиббӣ ва равонӣ',
          'Дастрасӣ ба намояндаи ҳуқуқӣ',
        ],
      },
      ru: {
        title: 'Право пострадавших от торговли людьми на бесплатную юридическую, медицинскую и психологическую помощь',
        summary:
          'Законодательные гарантии бесплатного доступа пострадавших граждан к первичной медицинской, психологической и правовой поддержке.',
        paragraphs: [
          'В соответствии со статьёй 16 Закона Республики Таджикистан № 1096 лица, признанные пострадавшими от торговли людьми, имеют право на получение неотложной медицинской помощи, психологического сопровождения и бесплатной правовой консультации.',
          'Предоставление базовой помощи осуществляется с уважением человеческого достоинства и не ставится в зависимость от согласия пострадавшего давать показания.',
        ],
        warningSigns: [
          'Удержание человека без медицинской помощи при травмах или болезни',
          'Запугивание тем, что обращение к врачу или юристу приведёт к депортации или наказанию',
          'Попытки взимать плату за гарантированные государством услуги поддержки',
        ],
        practicalTips: [
          'Обращайтесь через официальные государственные каналы или уполномоченные центры помощи.',
          'Просите медицинскую фиксацию состояния здоровья для дальнейшей правовой защиты.',
        ],
        videoDuration: '03:45',
        videoChapters: [
          'Гарантии статьи 16 Закона № 1096',
          'Медицинская и психологическая поддержка',
          'Бесплатная юридическая консультация',
        ],
      },
      uz: {
        title: 'Odam savdosi jabrlanuvchilarining bepul huquqiy, tibbiy va psixologik yordam olish huquqi',
        summary:
          'Jabrlangan fuqarolarning birlamchi tibbiy, psixologik va huquqiy yordamga bepul kirishiga doir qonuniy kafolatlar.',
        paragraphs: [
          'Tojikiston Respublikasining 1096-sonli Qonuni 16-moddasiga binoan, odam savdosi qurboni deb topilgan shaxslar shoshilinch tibbiy yordam, psixologik qo‘llab-quvvatlash va bepul huquqiy maslahat olish huquqiga ega.',
          'Yordam ko‘rsatish inson sha’ni va qadr-qimmatini hurmat qilgan holda amalga oshiriladi hamda jabrlanuvchining tergovda guvohlik berishiga bog‘lab qo‘yilmaydi.',
        ],
        warningSigns: [
          'Shaxsni kasallik yoki jarohat paytida tibbiy yordamdan mahrum qilish',
          'Shifokor yoki huquqshunosga murojaat qilish hibsga olishga olib keladi deb qo‘rqitish',
          'Davlat kafolatlagan yordam xizmatlari uchun noqonuniy haq talab qilish',
        ],
        practicalTips: [
          'Rasmiy davlat idoralari yoki vakolatli yordam markazlari orqali murojaat qiling.',
          'Tibbiy ko‘rik vaqtida salomatlik holatini rasman qayd etishni so‘rang.',
        ],
        videoDuration: '03:45',
        videoChapters: [
          '1096-sonli Qonunning 16-moddasi kafolatlari',
          'Tibbiy va psixologik yordam turlari',
          'Bepul huquqiy himoya olish tartibi',
        ],
      },
      en: {
        title: 'Victims’ Right to Free Legal, Medical, and Psychological Assistance',
        summary:
          'Statutory guarantees granting affected citizens free access to emergency healthcare, psychological counseling, and legal representation.',
        paragraphs: [
          'Under Article 16 of Tajikistan Law No. 1096, individuals identified as victims of human trafficking have the right to prompt medical care, psychological counseling, and free legal assistance.',
          'Support services are provided with respect for human dignity and are not conditioned upon the victim’s willingness to testify against perpetrators.',
        ],
        warningSigns: [
          'Denying access to urgent healthcare or essential medication',
          'Intimidating victims by claiming doctors or lawyers will report them for arrest',
          'Demanding unlawful payments for state-guaranteed victim assistance',
        ],
        practicalTips: [
          'Seek referrals through authorized state bodies or recognized victim assistance centers.',
          'Request documented medical records to support legal protection and recovery.',
        ],
        videoDuration: '03:45',
        videoChapters: [
          'Article 16 Legal Guarantees',
          'Medical and Psychological Care',
          'Access to Free Legal Counsel',
        ],
      },
    },
  },
  {
    id: 22,
    slug: 'safe-shelters-support-centers',
    sections: ['legal', 'awareness'],
    categoryLabel: {
      tg: 'Паноҳгоҳ ва дастгирӣ',
      ru: 'Приюты и центры поддержки',
      uz: 'Xavfsiz boshpanalar va markazlar',
      en: 'Safe Shelters & Support',
    },
    publishedDate: '13.12.2026',
    officialSource:
      'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 17',
    infographicTheme: 'shelter',
    translations: {
      tg: {
        title: 'Паноҳгоҳҳои амн ва марказҳои дастгирии ҷабрдидагон дар Тоҷикистон',
        summary:
          'Нақши муассисаҳои махсусгардонидашуда дар таъмини ҷои амни зист, ғизо, барқарорсозӣ ва ҳифзи ҷисмонии ҷабрдидагон.',
        paragraphs: [
          'Тибқи моддаи 17 Қонуни ҶТ № 1096, давлат барои таъсис ва фаъолияти марказҳои кӯмак ба қурбониёни савдои одамон ва паноҳгоҳҳои муваққатии амн мусоидат менамояд.',
          'Дар ин муассисаҳо суроға ва ҳузури ҷабрдидагон махфӣ нигоҳ дошта шуда, муҳити амн барои барқарорсозии ҷисмонӣ, равонӣ ва иҷтимоии шахсони зарардида фароҳам оварда мешавад.',
        ],
        warningSigns: [
          'Шахси зарардида бидуни манзили амн мондааст ё аз таъқиби гунаҳкорон метарсад',
          'Пешниҳодҳои шубҳаноки «хонаи муваққатӣ» аз ҷониби шахсони ношинос дар вокзал ё фурудгоҳ',
          'Талаб кардани фоида ё хидмати иҷборӣ бар ивази ҷои хоб',
        ],
        practicalTips: [
          'Ҷойгиркунӣ дар паноҳгоҳҳои амн танҳо тавассути роҳхати мақомоти ваколатдор ва созмонҳои тасдиқшуда сурат мегирад.',
          'Ҳеҷ гоҳ суроғаи паноҳгоҳи амнро ба шахсони сеюм ё дар шабакаҳои иҷтимоӣ нависед.',
        ],
        videoDuration: '03:30',
        videoChapters: [
          'Вазифаҳои марказҳои дастгирӣ',
          'Қоидаҳои махфияти суроғаи паноҳгоҳ',
          'Роҳнамои ҷойгиркунии амн',
        ],
      },
      ru: {
        title: 'Безопасные приюты и центры поддержки пострадавших в Таджикистане',
        summary:
          'Роль специализированных учреждений в предоставлении безопасного временного жилья, питания и реабилитации пострадавшим.',
        paragraphs: [
          'Согласно статье 17 Закона Республики Таджикистан № 1096 государство содействует созданию и работе специализированных центров помощи и безопасных приютов для пострадавших от торговли людьми.',
          'В таких учреждениях соблюдается строгий режим конфиденциальности места нахождения и обеспечивается защита от повторного преследования.',
        ],
        warningSigns: [
          'Отсутствие безопасного жилья и угроза преследования со стороны вербовщиков',
          'Подозрительные предложения «бесплатного ночлега» от незнакомых лиц на вокзалах и границах',
          'Требование отработать предоставленное временное жильё',
        ],
        practicalTips: [
          'Направление в безопасные центры осуществляется через уполномоченные государственные органы и профильные структуры.',
          'Не публикуйте адрес и фотографии приюта, чтобы не подвергать опасности других людей.',
        ],
        videoDuration: '03:30',
        videoChapters: [
          'Статья 17 и роль центров помощи',
          'Режим конфиденциальности приютов',
          'Порядок безопасного размещения',
        ],
      },
      uz: {
        title: 'Tojikistonda jabrlanuvchilar uchun xavfsiz boshpanalar va qo‘llab-quvvatlash markazlari',
        summary:
          'Ixtisoslashgan muassasalarning xavfsiz vaqtinchalik yashash joyi, oziq-ovqat va reabilitatsiya ta’minlashdagi o‘rni.',
        paragraphs: [
          'Tojikiston Respublikasining 1096-sonli Qonuni 17-moddasiga muvofiq, davlat odam savdosi qurbonlariga yordam ko‘rsatish markazlari va xavfsiz boshpanalar faoliyatiga ko‘maklashadi.',
          'Bunday muassasalarda joylashuv manzili qat’iy sir saqlanadi hamda jabrlanuvchilarni qayta ta’qib qilishdan himoyalash choralari ko‘riladi.',
        ],
        warningSigns: [
          'Jabrlanuvchining xavfsiz turar joyi yo‘qligi va ta’qib xavfi mavjudligi',
          'Vokzal yoki aeroportda notanish shaxslarning shubhali «bepul turar joy» takliflari',
          'Vaqtinchalik boshpana evaziga majburiy mehnat yoki haq talab qilinishi',
        ],
        practicalTips: [
          'Xavfsiz markazlarga joylashtirish faqat vakolatli davlat idoralari va tasdiqlangan tuzilmalar orqali amalga oshiriladi.',
          'Boshpana manzili yoki suratlarini hech qachon ijtimoiy tarmoqlarda tarqatmang.',
        ],
        videoDuration: '03:30',
        videoChapters: [
          'Qo‘llab-quvvatlash markazlari vazifalari',
          'Boshpana manzilining maxfiylik tartibi',
          'Xavfsiz joylashtirish yo‘riqnomasi',
        ],
      },
      en: {
        title: 'Safe Shelters and Victim Support Centers in Tajikistan',
        summary:
          'How specialized protection facilities provide secure temporary housing, nutrition, rehabilitation, and physical safety for victims.',
        paragraphs: [
          'Under Article 17 of Tajikistan Law No. 1096, the state supports specialized assistance centers and safe shelters for victims of human trafficking.',
          'These facilities maintain strict confidentiality regarding locations and resident identities to prevent intimidation or retaliation.',
        ],
        warningSigns: [
          'Lack of safe housing paired with threats from recruiters or traffickers',
          'Unsolicited offers of "free shelter" from strangers at transit hubs or borders',
          'Demands to perform labor in exchange for temporary accommodation',
        ],
        practicalTips: [
          'Placement in safe shelters occurs strictly through authorized state authorities and vetted partner bodies.',
          'Never disclose shelter addresses or post photos of protective facilities online.',
        ],
        videoDuration: '03:30',
        videoChapters: [
          'Functions of Support Centers',
          'Location Confidentiality Standards',
          'Safe Intake Procedures',
        ],
      },
    },
  },
  {
    id: 23,
    slug: 'state-guarantee-victim-privacy',
    sections: ['legal', 'awareness'],
    categoryLabel: {
      tg: 'Махфият ва амнияти шахсӣ',
      ru: 'Конфиденциальность данных',
      uz: 'Shaxsiy ma’lumotlar maxfiyligi',
      en: 'Privacy & Data Protection',
    },
    publishedDate: '13.12.2026',
    officialSource:
      'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 19',
    infographicTheme: 'shield',
    translations: {
      tg: {
        title: 'Кафолати давлатии махфияти маълумоти шахсии ҷабрдида',
        summary:
          'Манъи қатъии ифшои ном, акс, навор, суроға ва дигар маълумоте, ки ба шиносоии ҷабрдида оварда мерасонанд.',
        paragraphs: [
          'Моддаи 19 Қонуни ҶТ № 1096 махфияти маълумот дар бораи шахсият, ҳаёти шахсӣ ва ҷои истиқомати қурбонии савдои одамонро кафолат медиҳад. Шахсони мансабдор ва кормандони иҷтимоӣ вазифадоранд ин маълумотро ошкор насозанд.',
          'Дар платформаи «ҲИМОЯ» низ паҳн кардани матн, акс ё наворе, ки чеҳра ё ному насаби ҷабрдидаро ошкор месозад, қатъиян манъ буда, ҳамчун поймолкунии амнияти инсон арзёбӣ мешавад.',
        ],
        warningSigns: [
          'Дархости аксбардорӣ ё сабти видеоии ошкоро аз шахси зарардида бе ризоияти қонунӣ',
          'Нашри ном, рақами телефон ё суроғаи оилаи ҷабрдида дар шабакаҳои иҷтимоӣ',
          'Талаби паҳн кардани ҳикояи шахсӣ бо нишони чеҳра дар гурӯҳҳои паёмрасон',
        ],
        practicalTips: [
          'Ҳангоми машварат ё гузориш танҳо бо шабакаҳои расмӣ ва муҳофизатшуда маълумот диҳед.',
          'Агар акс ё маълумоти шахсии ҷабрдида дар интернет пайдо шавад, фавран ба мақомоти салоҳиятдор хабар диҳед.',
        ],
        videoDuration: '03:15',
        videoChapters: [
          'Муқаррароти моддаи 19 Қонуни № 1096',
          'Чаро пинҳон нигоҳ доштани чеҳра ва ном ҳатмист',
          'Стандартҳои махфияти «ҲИМОЯ»',
        ],
      },
      ru: {
        title: 'Государственная гарантия конфиденциальности персональных данных пострадавшего',
        summary:
          'Строгий запрет на разглашение имени, фотографий, видео, адреса и любых сведений, позволяющих установить личность пострадавшего.',
        paragraphs: [
          'Статья 19 Закона Республики Таджикистан № 1096 гарантирует защиту сведений о личности, частной жизни и местонахождении пострадавшего от торговли людьми.',
          'На платформе «ҲИМОЯ» строго запрещена публикация текстов, изображений или видеоматериалов, раскрывающих имя или лицо пострадавшего, поскольку это создаёт прямую угрозу безопасности.',
        ],
        warningSigns: [
          'Попытки сфотографировать или снять на видео лицо пострадавшего без правовых оснований',
          'Разглашение фамилии, номера телефона или домашнего адреса пострадавшего в сети',
          'Распространение личных историй с узнаваемыми деталями в мессенджерах',
        ],
        practicalTips: [
          'Передавайте сведения о происшествии исключительно по официальным защищённым каналам.',
          'При обнаружении утечки персональных данных незамедлительно информируйте уполномоченные органы.',
        ],
        videoDuration: '03:15',
        videoChapters: [
          'Положения статьи 19 Закона № 1096',
          'Запрет на публикацию лица и имени',
          'Правила безопасности данных в «ҲИМОЯ»',
        ],
      },
      uz: {
        title: 'Jabrlanuvchi shaxsiy ma’lumotlarining maxfiyligiga oid davlat kafolati',
        summary:
          'Jabrlanuvchining ismi-sharifi, surati, videosi, manzili va shaxsini aniqlashga olib keladigan har qanday ma’lumotni oshkor qilishni qat’iyan taqiqlash.',
        paragraphs: [
          'Tojikiston Respublikasining 1096-sonli Qonuni 19-moddasi odam savdosi qurbonining shaxsi, shaxsiy hayoti va turar joyi haqidagi ma’lumotlarning maxfiyligini kafolatlaydi.',
          '«ҲИМОЯ» platformasida jabrlanuvchining yuzi yoki ismi ochiq ko‘rinadigan matn, rasm yoki videolarni joylashtirish qat’iyan man etiladi.',
        ],
        warningSigns: [
          'Jabrlanuvchini ruxsatsiz suratga yoki videoga olishga urinish',
          'Ijtimoiy tarmoqlarda jabrlanuvchi oilasining ismi, telefon raqami yoki manzilini e’lon qilish',
          'Messenjerlarda shaxsni tanish mumkin bo‘lgan tafsilotlarni tarqatish',
        ],
        practicalTips: [
          'Hodisa haqidagi ma’lumotlarni faqat rasmiy va himoyalangan davlat kanallariga taqdim eting.',
          'Shaxsiy ma’lumotlar tarqalgani aniqlansa, darhol vakolatli organlarga xabar bering.',
        ],
        videoDuration: '03:15',
        videoChapters: [
          '1096-sonli Qonunning 19-moddasi talablari',
          'Yuz va ismni yashirishning hayotiy ahamiyati',
          '«ҲИМОЯ» maxfiylik me’yorlari',
        ],
      },
      en: {
        title: 'State Guarantee of Victim Personal Data Confidentiality',
        summary:
          'Strict legal prohibition against disclosing names, photos, videos, addresses, or identifying details of trafficking victims.',
        paragraphs: [
          'Article 19 of Tajikistan Law No. 1096 guarantees the confidentiality of a victim’s identity, private life, and whereabouts. Officials and service providers are legally bound to safeguard these records.',
          'The ҲИМОЯ platform strictly prohibits publishing any text, image, or video that reveals a victim’s face or full name, protecting individuals from stigma and retaliation.',
        ],
        warningSigns: [
          'Unauthorized attempts to photograph or record a victim’s face',
          'Sharing a victim’s name, phone number, or family address on social media',
          'Forwarding identifying details in public messaging groups',
        ],
        practicalTips: [
          'Submit incident details strictly through official, secure institutional channels.',
          'Report any unauthorized exposure of victim identity to competent authorities promptly.',
        ],
        videoDuration: '03:15',
        videoChapters: [
          'Article 19 Statutory Protections',
          'Why Anonymity Saves Lives',
          'ҲИМОЯ Confidentiality Rules',
        ],
      },
    },
  },
  {
    id: 24,
    slug: 'non-punishment-coerced-acts',
    sections: ['legal'],
    categoryLabel: {
      tg: 'Кафолатҳои ҳуқуқӣ',
      ru: 'Правовые гарантии',
      uz: 'Huquqiy kafolatlar',
      en: 'Legal Safeguards',
    },
    publishedDate: '13.12.2026',
    officialSource:
      'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон» ва Кодекси ҷиноятии ҶТ',
    infographicTheme: 'justice',
    translations: {
      tg: {
        title: 'Озод будани ҷабрдида аз ҷавобгарӣ барои кирдорҳое, ки дар натиҷаи маҷбуркунӣ содир шудаанд',
        summary:
          'Принсипи ҳуқуқии ҷазо надодани қурбонии савдои одамон барои кирдорҳои маҷбурии давраи истисмор.',
        paragraphs: [
          'Қонунгузории Ҷумҳурии Тоҷикистон эътироф мекунад, ки шахси зери фишори ҷисмонӣ, таҳдид ё фиреб қарордошта иродаи озод надорад. Аз ин рӯ, барои вайронкунии қоидаҳои будубош ё кирдорҳои маҷбурӣ ҷабрдида набояд ҷазо дода шавад.',
          'Одамфурӯшон аксар вақт тарси «ба мақомот муроҷиат кунӣ, туро барои ҳуҷҷати қалбакӣ ё гузаштани мӯҳлати виза зиндонӣ мекунанд»-ро ҳамчун абзори назорат истифода мебаранд. Ин иддао фиреби маҳз аст.',
        ],
        warningSigns: [
          'Тарсонидани коргар бо таъқиби полис бинобар гузаштани мӯҳлати сабти ном',
          'Маҷбур кардани шахс ба имзои санадҳо ё иҷрои корҳои ғайриқонунӣ таҳти таҳдид',
          'Боваронидани ҷабрдида, ки гӯё ӯ низ дар ҷиноят шарик аст',
        ],
        practicalTips: [
          'Ҳангоми муроҷиат ба мақомот воқеияти фишор, таҳдид ва мусодираи ҳуҷҷатҳоро возеҳ баён кунед.',
          'Аз адвокат ё намояндаи ҳуқуқии давлатӣ истифода баред, то мақоми ҷабрдида расман сабт шавад.',
        ],
        videoDuration: '03:50',
        videoChapters: [
          'Принсипи озодӣ аз ҷавобгарӣ ҳангоми маҷбуркунӣ',
          'Чӣ тавр фиреби «тарс аз полис» шикаста мешавад',
          'Сабти расмии далелҳои фишор',
        ],
      },
      ru: {
        title: 'Освобождение пострадавшего от ответственности за деяния, совершённые по принуждению',
        summary:
          'Правовой принцип непривлечения жертв торговли людьми к ответственности за действия, совершённые под угрозой и принуждением.',
        paragraphs: [
          'Законодательство Республики Таджикистан учитывает, что человек, находившийся под угрозой насилия, шантажа или обмана, лишён свободы выбора. Пострадавший не должен подвергаться наказанию за нарушения, вызванные эксплуатацией.',
          'Торговцы людьми намеренно внушают жертвам страх перед полицией из-за просроченной регистрации или отсутствия документов, чтобы удерживать их под контролем.',
        ],
        warningSigns: [
          'Шантаж нарушением миграционного режима для удержания человека в эксплуатации',
          'Принуждение к противоправным действиям под угрозой расправы над семьёй',
          'Утверждения преступников о том, что пострадавший «сам во всём виноват»',
        ],
        practicalTips: [
          'При обращении за помощью подробно изложите факты угроз, изоляции и изъятия паспорта.',
          'Запросите участие защитника для официального признания статуса пострадавшего.',
        ],
        videoDuration: '03:50',
        videoChapters: [
          'Правовой принцип освобождения от ответственности',
          'Разоблачение шантажа документами',
          'Фиксация фактов принуждения',
        ],
      },
      uz: {
        title: 'Majburlash natijasida sodir etilgan harakatlar uchun jabrlanuvchining javobgarlikdan ozod etilishi',
        summary:
          'Ekspluatatsiya davrida tahdid va majburlash ostida qilingan harakatlar uchun jabrlanuvchini jazolamaslik huquqiy tamoyili.',
        paragraphs: [
          'Tojikiston Respublikasi qonunchiligi zo‘ravonlik, shantaj yoki aldash ostida qolgan shaxs erkin tanlov imkoniyatidan mahrum bo‘lishini tan oladi. Shu sababli jabrlanuvchi majburiy harakatlar yoki hujjat muddati o‘tishi uchun jazolanmasligi lozim.',
          'Odam savdogarlari ko‘pincha «politsiyaga murojaat qilsang, o‘zingni qamashadi» degan yolg‘on qo‘rquv orqali odamlarni qo‘lda ushlab turadi.',
        ],
        warningSigns: [
          'Migratsiya muddati o‘tgani bilan qo‘rqitib, mehnatga majburlash',
          'Tahdid ostida noqonuniy topshiriqlarni bajarishga undash',
          'Jabrlanuvchini go‘yo o‘zi ham aybdor ekaniga ishontirishga urinish',
        ],
        practicalTips: [
          'Vakolatli organlarga murojaat qilganda bosim, tahdid va hujjat olib qo‘yilgani holatlarini aniq ayting.',
          'Jabrlanuvchi maqomini rasmiylashtirish uchun davlat huquqshunosi ishtirokini so‘rang.',
        ],
        videoDuration: '03:50',
        videoChapters: [
          'Majburiy harakatlar uchun javobgarlikdan ozodlik tamoyili',
          'Hujjat bilan shantaj qilish usullarini fosh etish',
          'Bosim dalillarini rasmiylashtirish',
        ],
      },
      en: {
        title: 'Non-Punishment of Victims for Acts Committed Under Coercion',
        summary:
          'Legal principle shielding trafficking victims from criminal or administrative punishment for unlawful acts compelled during exploitation.',
        paragraphs: [
          'Tajikistan law recognizes that individuals subjected to threats, coercion, or deception lack free agency. Accordingly, victims should not face penalties for immigration violations or acts compelled by traffickers.',
          'Traffickers routinely exploit fear of arrest over expired visas or missing documents to stop victims from seeking help. Recognizing this legal protection breaks that control.',
        ],
        warningSigns: [
          'Using expired registration threats to trap a worker in exploitation',
          'Forcing victims into illegal tasks under threats to their family',
          'Telling victims they will be treated as criminals if they contact police',
        ],
        practicalTips: [
          'Clearly state any threats, confiscation of documents, and coercion when reporting.',
          'Request legal counsel to ensure formal recognition of victim status.',
        ],
        videoDuration: '03:50',
        videoChapters: [
          'Non-Punishment Legal Principle',
          'Overcoming Document Intimidation',
          'Documenting Evidence of Coercion',
        ],
      },
    },
  },
  {
    id: 25,
    slug: 'safe-return-social-reintegration',
    sections: ['legal', 'awareness'],
    categoryLabel: {
      tg: 'Бозгашт ва барқарорсозӣ',
      ru: 'Возвращение и реинтеграция',
      uz: 'Xavfsiz qaytish va tiklanish',
      en: 'Safe Return & Recovery',
    },
    publishedDate: '13.12.2026',
    officialSource:
      'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 20',
    infographicTheme: 'migration',
    translations: {
      tg: {
        title: 'Бозгашти амн ва барқарорсозии иҷтимоии шаҳрвандони зарардида',
        summary:
          'Механизмҳои давлатии баргардонидани шаҳрвандон ба ватан, барқароркунии ҳуҷҷатҳо, касбомӯзӣ ва мутобиқсозии иҷтимоӣ.',
        paragraphs: [
          'Тибқи моддаи 20 Қонуни ҶТ № 1096, Ҷумҳурии Тоҷикистон ба бозгашти ихтиёрӣ ва амни шаҳрвандони худ, ки дар хориҷа қурбонии савдои одамон гардидаанд, мусоидат менамояд.',
          'Пас аз бозгашт барномаҳои барқарорсозии иҷтимоӣ — аз ҷумла барқарор намудани шиноснома ва шаҳодатномаҳо, таълими касбӣ ва мусоидат ба шуғли шоиста — амалӣ мегарданд.',
        ],
        warningSigns: [
          'Мусодира ё гум шудани шиноснома дар кишвари хориҷӣ',
          'Тавсияи бозгашт тавассути роҳҳои ғайриқонунӣ ё шахсони миёнарави беном',
          'Набудани маблағи роҳ ва тарс аз вохӯрӣ бо оила баъд аз осеб',
        ],
        practicalTips: [
          'Барои бозгашти амн танҳо бо сафоратхона, консулгарӣ ё мақомоти расмии Тоҷикистон ҳамкорӣ кунед.',
          'Дар ватан барои барқарорсозии ҳуҷҷатҳо ва касбомӯзӣ ба марказҳои иҷтимоӣ муроҷиат намоед.',
        ],
        videoDuration: '03:40',
        videoChapters: [
          'Механизми бозгашти амн (моддаи 20)',
          'Барқарорсозии ҳуҷҷатҳои гумшуда',
          'Дастгирии иҷтимоӣ ва шуғл пас аз бозгашт',
        ],
      },
      ru: {
        title: 'Безопасное возвращение и социальная реинтеграция пострадавших граждан',
        summary:
          'Государственные механизмы возвращения граждан на родину, восстановления документов, профессионального обучения и социальной адаптации.',
        paragraphs: [
          'Согласно статье 20 Закона Республики Таджикистан № 1096 государство содействует добровольному и безопасному возвращению своих граждан, пострадавших от торговли людьми за рубежом.',
          'После возвращения реализуются меры социальной реинтеграции: восстановление утраченных документов, медицинская реабилитация, профессиональная подготовка и содействие трудоустройству.',
        ],
        warningSigns: [
          'Отсутствие паспорта или утрата документов в иностранном государстве',
          'Предложения вернуться нелегальными маршрутами без официального оформления',
          'Финансовая беспомощность и страх осуждения со стороны окружающих',
        ],
        practicalTips: [
          'Обращайтесь в посольство или консульство Таджикистана для оформления свидетельства на возвращение.',
          'Используйте государственные программы переобучения и социальной поддержки после приезда.',
        ],
        videoDuration: '03:40',
        videoChapters: [
          'Статья 20: безопасное возвращение',
          'Восстановление паспортов и справок',
          'Социальная адаптация и занятость',
        ],
      },
      uz: {
        title: 'Jabrlangan fuqarolarning xavfsiz qaytishi va ijtimoiy tiklanishi',
        summary:
          'Fuqarolarni vatanga xavfsiz qaytarish, yo‘qolgan hujjatlarni tiklash, kasbga o‘qitish va ijtimoiy moslashtirish davlat mexanizmlari.',
        paragraphs: [
          'Tojikiston Respublikasining 1096-sonli Qonuni 20-moddasiga ko‘ra, davlat xorijda odam savdosi qurboniga aylangan fuqarolarining ixtiyoriy va xavfsiz qaytishiga ko‘maklashadi.',
          'Vatanga qaytgandan so‘ng pasportni tiklash, tibbiy-psixologik reabilitatsiya, kasb-hunarga o‘qitish va munosib ish topishda yordam ko‘rsatiladi.',
        ],
        warningSigns: [
          'Xorijiy davlatda pasportning olib qo‘yilishi yoki yo‘qolishi',
          'Rasmiy hujjatsiz, noqonuniy yo‘llar bilan qaytish takliflari',
          'Yo‘l haqining yo‘qligi va jamoatchilik bosimidan qo‘rqish',
        ],
        practicalTips: [
          'Qaytish guvohnomasini rasmiylashtirish uchun Tojikiston elchixonasi yoki konsulligiga murojaat qiling.',
          'Qaytgandan keyin bandlik va ijtimoiy himoya markazlarining tiklash dasturlaridan foydalaning.',
        ],
        videoDuration: '03:40',
        videoChapters: [
          'Xavfsiz qaytish mexanizmi (20-modda)',
          'Hujjatlarni tiklash tartibi',
          'Ijtimoiy tiklanish va bandlik dasturlari',
        ],
      },
      en: {
        title: 'Safe Return and Social Reintegration of Affected Citizens',
        summary:
          'State frameworks facilitating safe repatriation, replacement of lost documents, vocational training, and social reintegration.',
        paragraphs: [
          'Under Article 20 of Tajikistan Law No. 1096, the state facilitates the voluntary, dignified, and safe return of citizens subjected to human trafficking abroad.',
          'Upon return, reintegration programs help restore civil documents, provide medical recovery, and support vocational training and lawful employment.',
        ],
        warningSigns: [
          'Loss or confiscation of identity documents while abroad',
          'Offers from smugglers to cross borders illegally instead of official repatriation',
          'Lack of travel funds combined with fear of social stigma at home',
        ],
        practicalTips: [
          'Coordinate return strictly through Tajikistan embassies, consulates, or official authorities.',
          'Engage with authorized social support programs for vocational and legal reintegration.',
        ],
        videoDuration: '03:40',
        videoChapters: [
          'Article 20 Safe Repatriation',
          'Restoring Civil Identity Documents',
          'Reintegration and Employment Support',
        ],
      },
    },
  },
  {
    id: 26,
    slug: 'protection-witnesses-victims-court',
    sections: ['legal'],
    categoryLabel: {
      tg: 'Мурофиаи судӣ ва ҳимоя',
      ru: 'Судебная защита свидетелей',
      uz: 'Sud jarayoni va guvohlar himoyasi',
      en: 'Trial & Witness Protection',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Кодекси мурофиавии ҷиноятии Ҷумҳурии Тоҷикистон',
    infographicTheme: 'justice',
    translations: {
      tg: {
        title: 'Ҳифзи шоҳидон ва ҷабрдидагон дар раванди тафтишот ва мурофиаи судӣ',
        summary:
          'Чораҳои мурофиавӣ барои таъмини бехатарии ҷабрдида, мурофиаи пӯшида ва пешгирии фишор дар давраи тафтишот.',
        paragraphs: [
          'Тибқи Кодекси мурофиавии ҷиноятии Ҷумҳурии Тоҷикистон, ҳангоми мавҷудияти хатар ба ҳаёт ё саломатии ҷабрдида ва шоҳид, мақомоти тафтишот ва суд вазифадоранд чораҳои махсуси бехатариро татбиқ намоянд.',
          'Чунин чораҳо баргузории мурофиаи пӯшидаи судӣ, пинҳон нигоҳ доштани маълумоти шиносномавӣ дар протоколҳо ва пешгирии тамос ё таҳдиди бевоситаи гумонбаронро дар бар мегиранд.',
        ],
        warningSigns: [
          'Таҳдид ба ҷабрдида ё оилаи ӯ барои бозпас гирифтани ариза',
          'Кӯшиши пахши равонӣ тавассути вохӯриҳои ғайрирасмӣ ё пешниҳоди пул',
          'Паҳн кардани маълумоти махфии тафтишот ба ашхоси бегона',
        ],
        practicalTips: [
          'Ҳар гуна таҳдид ё фишори беруниро фавран ба муфаттиш ва прокурор хаттӣ хабар диҳед.',
          'Ҳуқуқ доред барои баррасии парванда дар мурофиаи пӯшида дархост пешниҳод намоед.',
        ],
        videoDuration: '03:35',
        videoChapters: [
          'Асосҳои мурофиавии ҳифзи шоҳидон',
          'Мурофиаи пӯшида ва амнияти шахсӣ',
          'Чӣ бояд кард ҳангоми фишор дар рафти тафтишот',
        ],
      },
      ru: {
        title: 'Защита свидетелей и пострадавших в ходе следствия и судебного разбирательства',
        summary:
          'Процессуальные меры безопасности: закрытые судебные заседания, сокрытие данных и пресечение давления со стороны обвиняемых.',
        paragraphs: [
          'Уголовно-процессуальный кодекс Республики Таджикистан предусматривает применение мер безопасности в отношении пострадавших и свидетелей при наличии угрозы их жизни, здоровью или семье.',
          'К числу законных мер относятся проведение закрытого судебного разбирательства, ограничение доступа к анкетным данным и защита от контактов с подозреваемыми.',
        ],
        warningSigns: [
          'Угрозы или уговоры с требованием забрать заявление из правоохранительных органов',
          'Попытки подкупа или давления через знакомых обвиняемого',
          'Разглашение материалов следствия посторонним лицам',
        ],
        practicalTips: [
          'Незамедлительно сообщайте следователю или прокурору о любых угрозах в адрес семьи.',
          'Подавайте ходатайство о закрытом рассмотрении дела для сохранения тайны личности.',
        ],
        videoDuration: '03:35',
        videoChapters: [
          'Процессуальные гарантии безопасности',
          'Закрытое заседание и защита данных',
          'Действия при попытке давления',
        ],
      },
      uz: {
        title: 'Tergov va sud jarayonida guvohlar hamda jabrlanuvchilarni himoya qilish',
        summary:
          'Jabrlanuvchi xavfsizligini ta’minlash, yopiq sud majlislari va tergov davrida bosimning oldini olish protsessual choralari.',
        paragraphs: [
          'Tojikiston Respublikasining Jinoyat-protsessual kodeksiga muvofiq, jabrlanuvchi va guvoh hayotiga yoki sog‘lig‘iga xavf tug‘ilganda tergov organlari va sud maxsus himoya choralarini qo‘llashi shart.',
          'Bunday choralarga yopiq sud majlisini o‘tkazish, shaxsiy ma’lumotlarni bayonnomalarda yashirish va gumonlanuvchilar bilan bevosita to‘qnashuvning oldini olish kiradi.',
        ],
        warningSigns: [
          'Arizani qaytarib olishni talab qilib jabrlanuvchi yoki oilasiga tahdid qilish',
          'Gumonlanuvchi tanishlari orqali pul taklif qilish yoki psixologik bosim o‘tkazish',
          'Tergov tafsilotlarini begona shaxslarga oshkor qilish',
        ],
        practicalTips: [
          'Har qanday tahdid yoki bosim holatini zudlik bilan tergovchi va prokurorga yozma bildiring.',
          'Shaxsiy daxlsizlikni saqlash uchun ishni yopiq sud majlisida ko‘rish haqida iltimosnoma bering.',
        ],
        videoDuration: '03:35',
        videoChapters: [
          'Guvohlarni himoya qilish protsessual asoslari',
          'Yopiq sud majlisi va ma’lumotlarni yashirish',
          'Bosim bo‘lganda ko‘riladigan choralar',
        ],
      },
      en: {
        title: 'Protection of Witnesses and Victims During Investigation and Trial',
        summary:
          'Procedural safeguards ensuring victim safety, closed court hearings, identity protection, and prevention of witness intimidation.',
        paragraphs: [
          'Under the Criminal Procedure Code of the Republic of Tajikistan, investigators and courts must apply protective measures whenever a victim or witness faces threats to life or health.',
          'Available safeguards include closed court proceedings, sealing identifying records in case files, and preventing direct intimidation by suspects.',
        ],
        warningSigns: [
          'Threats or pressure urging a victim to withdraw an official complaint',
          'Bribery offers or intimidation delivered through third parties',
          'Unauthorized leaks of confidential investigative records',
        ],
        practicalTips: [
          'Report any threats or intimidation immediately in writing to the investigator and prosecutor.',
          'Request a closed court hearing to preserve privacy and personal safety.',
        ],
        videoDuration: '03:35',
        videoChapters: [
          'Procedural Safety Measures',
          'Closed Hearings & Sealed Records',
          'Responding to Intimidation',
        ],
      },
    },
  },
  {
    id: 27,
    slug: 'urgent-reporting-prosecutor-mia',
    sections: ['legal', 'awareness'],
    categoryLabel: {
      tg: 'Муроҷиати расмӣ',
      ru: 'Обращение в органы правопорядка',
      uz: 'Huquqni muhofaza qiluvchi organlarga murojaat',
      en: 'Law Enforcement Reporting',
    },
    publishedDate: '13.12.2026',
    officialSource:
      'Прокуратураи генералии Ҷумҳурии Тоҷикистон ва Вазорати корҳои дохилии Ҷумҳурии Тоҷикистон',
    infographicTheme: 'justice',
    translations: {
      tg: {
        title: 'Тартиби муроҷиати фаврӣ ба мақомоти ҳифзи ҳуқуқ ва прокуратура',
        summary:
          'Қадамҳои дурусти пешниҳоди ариза ё хабар дар бораи савдои одамон ва риояи қоидаҳои сабти далелҳо.',
        paragraphs: [
          'Шаҳрвандоне, ки бо хатари савдои одамон дучор шудаанд ё аз чунин ҳолат огоҳӣ доранд, метавонанд ба шӯъбаҳои Вазорати корҳои дохилӣ ва мақомоти прокуратураи Ҷумҳурии Тоҷикистон муроҷиат намоянд.',
          'Ҳангоми муроҷиат омода намудани маълумоти дақиқ — сана, макон, ному рақами телефони эҳтимолии миёнарав, паёмҳои захирашуда (скриншотҳо) ва чиптаҳо — ба суръатбахшии таҳқиқ ва ҳимояи фаврӣ кӯмак мекунад.',
        ],
        warningSigns: [
          'Нопадид шудани алоқа бо хешовандон пас аз сафари корӣ',
          'Дархости фиристодани маблағи калон барои «халос кардани» коргар аз дасти корфармо',
          'Сабти паёмҳои таҳдидомез дар телефон',
        ],
        practicalTips: [
          'Паёмҳо, расидҳои интиқоли пул ва эълонҳои шубҳаноки кориро нест накунед — онҳо ҳамчун далели расмӣ муҳиманд.',
          'Агар дар муроҷиат душворӣ дошта бошед, тавассути бахши «Алоқа ва SOS»-и платформа омодагии қадам ба қадам гиред.',
        ],
        videoDuration: '03:25',
        videoChapters: [
          'Салоҳияти ВКД ва Прокуратураи генералӣ',
          'Чӣ гуна далелҳои ибтидоиро дуруст нигоҳ дорем',
          'Тартиби пешниҳоди аризаи хаттӣ ё шифоҳӣ',
        ],
      },
      ru: {
        title: 'Порядок срочного обращения в правоохранительные органы и прокуратуру',
        summary:
          'Правильные шаги подачи заявления или сообщения о фактах торговли людьми и сохранения первичных доказательств.',
        paragraphs: [
          'Граждане, столкнувшиеся с угрозой или фактом торговли людьми, вправе незамедлительно обратиться в подразделения Министерства внутренних дел и органы прокуратуры Республики Таджикистан.',
          'Фиксация точных дат, имён посредников, сохранение переписок, квитанций о переводах и проездных документов существенно помогают следствию оперативно установить местонахождение пострадавшего.',
        ],
        warningSigns: [
          'Внезапная потеря связи с родственником после выезда на заработки',
          'Требования перевода денег за «выкуп» или «возврат документов»',
          'Поступление угроз через мессенджеры или неизвестные номера',
        ],
        practicalTips: [
          'Сохраняйте переписку, объявления о вакансиях и банковские квитанции для передачи правоохранительным органам.',
          'Подайте подробное заявление с указанием последнего известного места пребывания человека.',
        ],
        videoDuration: '03:25',
        videoChapters: [
          'Полномочия МВД и Генеральной прокуратуры',
          'Сохранение переписок и квитанций',
          'Оформление официального заявления',
        ],
      },
      uz: {
        title: 'Huquqni muhofaza qiluvchi organlar va prokuraturaga tezkor murojaat qilish tartibi',
        summary:
          'Odam savdosi holati haqida ariza yoki xabar berishning to‘g‘ri bosqichlari va dastlabki dalillarni saqlash qoidalari.',
        paragraphs: [
          'Odam savdosi xavfiga duch kelgan yoki bunday holatdan xabardor bo‘lgan fuqarolar Tojikiston Respublikasi Ichki ishlar vazirligi bo‘linmalari va prokuratura organlariga zudlik bilan murojaat qilishlari mumkin.',
          'Murojaatda aniq sanalar, vositachilar haqidagi ma’lumotlar, saqlangan yozishmalar, pul o‘tkazmasi cheklari va chipta nusxalarini taqdim etish tezkor tergov va himoyani tezlashtiradi.',
        ],
        warningSigns: [
          'Ish safaridan so‘ng yaqin kishi bilan aloqaning to‘satdan uzilishi',
          'Ishchini ozod qilish yoki hujjatini qaytarish uchun pul talab qilinishi',
          'Messenjerlar orqali tahdidli xabarlar kelishi',
        ],
        practicalTips: [
          'Yozishmalar, ish e’lonlari va to‘lov kvitansiyalarini o‘chirib tashlamang — ular rasmiy dalil sifatida muhim.',
          'Arizada shaxsning oxirgi ma’lum bo‘lgan manzili va aloqa raqamlarini aniq ko‘rsating.',
        ],
        videoDuration: '03:25',
        videoChapters: [
          'IIV va Bosh prokuratura vakolatlari',
          'Dalillarni saqlash tartibi',
          'Ariza topshirish bosqichlari',
        ],
      },
      en: {
        title: 'Procedure for Urgent Reporting to Law Enforcement and the Prosecutor’s Office',
        summary:
          'Step-by-step guidance on submitting urgent trafficking reports and preserving essential initial evidence for authorities.',
        paragraphs: [
          'Citizens facing human trafficking risks or possessing information about an incident can report immediately to the Ministry of Internal Affairs or the Prosecutor’s Office of the Republic of Tajikistan.',
          'Providing exact dates, known recruiter contacts, preserved messages, payment receipts, and travel details enables authorities to act quickly and locate victims.',
        ],
        warningSigns: [
          'Sudden loss of contact with a relative shortly after travel for work',
          'Demands for ransom or money to "release" a worker or passport',
          'Threatening messages sent from anonymous accounts or phones',
        ],
        practicalTips: [
          'Preserve job advertisements, chat logs, and transfer receipts without editing them.',
          'State the person’s last known location and companion details clearly in your report.',
        ],
        videoDuration: '03:25',
        videoChapters: [
          'Role of the MIA and Prosecutor’s Office',
          'Preserving Digital and Paper Evidence',
          'Filing an Official Report',
        ],
      },
    },
  },
  {
    id: 28,
    slug: 'consular-assistance-embassies-abroad',
    sections: ['legal', 'awareness'],
    categoryLabel: {
      tg: 'Ҳимоя дар хориҷа',
      ru: 'Консульская защита за рубежом',
      uz: 'Xorijda konsullik yordami',
      en: 'Consular Assistance Abroad',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Вазорати корҳои хориҷии Ҷумҳурии Тоҷикистон',
    infographicTheme: 'migration',
    translations: {
      tg: {
        title: 'Кӯмаки консулии сафоратхонаҳо ва намояндагиҳои Ҷумҳурии Тоҷикистон дар хориҷа',
        summary:
          'Ваколатҳои намояндагиҳои дипломатӣ дар ҳифзи ҳуқуқи шаҳрвандон, додани шаҳодатномаи бозгашт ва мусоидат дар ҳолати бӯҳронӣ.',
        paragraphs: [
          'Шаҳрванди Ҷумҳурии Тоҷикистон дар кадом кишваре набошад, таҳти ҳимояи давлат қарор дорад. Сафоратхонаҳо ва муассисаҳои консулии ҶТ барои ҳифзи ҳуқуқ ва манфиатҳои шаҳрвандон вазифадоранд.',
          'Агар шиносномаи шаҳрванд мусодира ё гум шуда бошад, муассисаи консулӣ пас аз муайян кардани шахсият шаҳодатномаи бозгашт ба Ҷумҳурии Тоҷикистонро расмӣ менамояд ва бо мақомоти кишвари иқомат ҳамкорӣ мекунад.',
        ],
        warningSigns: [
          'Пинҳон доштани нишона ва суроғаи сафоратхона аз коргар',
          'Боваронидани муҳоҷир, ки сафоратхона бе шиноснома кӯмак намекунад',
          'Мусодираи пурраи маблағ ва воситаҳои алоқа дар мулки бегона',
        ],
        practicalTips: [
          'Пеш аз сафар суроғаи расмии сафоратхона ё консулгарии ҶТ дар кишвари сафарро аз сомонаи ВКХ ҶТ сабт кунед.',
          'Ҳатто бе шиноснома дар даст, бо нусхаи акси он ё бо гуфтани маълумоти дақиқи шиносномавӣ ба консулгарӣ муроҷиат кардан мумкин аст.',
        ],
        videoDuration: '03:30',
        videoChapters: [
          'Ҳимояи шаҳрвандон берун аз ватан',
          'Гирифтани шаҳодатномаи бозгашт бе шиноснома',
          'Омодагӣ пеш аз сафар ба кишвари хориҷӣ',
        ],
      },
      ru: {
        title: 'Консульская помощь посольств и представительств Республики Таджикистан за рубежом',
        summary:
          'Полномочия дипломатических представительств по защите прав граждан, выдаче свидетельства на возвращение и помощи в кризисных ситуациях.',
        paragraphs: [
          'Граждане Республики Таджикистан пользуются защитой и покровительством государства за пределами страны. Посольства и консульства обязаны оказывать содействие при нарушении прав соотечественников.',
          'При утрате или изъятии паспорта консульское учреждение после подтверждения личности оформляет свидетельство на возвращение в Республику Таджикистан и взаимодействует с местными властями.',
        ],
        warningSigns: [
          'Изоляция работника и запрет связываться с дипломатическим представительством',
          'Ложь о том, что без оригинала паспорта консульство не примет гражданина',
          'Угрозы со стороны работодателя при попытке уточнить адрес посольства',
        ],
        practicalTips: [
          'Заранее запишите контакты посольства Таджикистана с официального сайта МИД РТ перед выездом.',
          'Сохраните в защищённой заметке серию паспорта — это ускорит оформление возвращения.',
        ],
        videoDuration: '03:30',
        videoChapters: [
          'Защита граждан за границей',
          'Свидетельство на возвращение без паспорта',
          'Рекомендации перед выездом',
        ],
      },
      uz: {
        title: 'Tojikiston Respublikasining xorijdagi elchixona va vakolatxonalari konsullik yordami',
        summary:
          'Diplomatik vakolatxonalarning fuqarolar huquqini himoya qilish, vatanga qaytish guvohnomasini berish va inqirozda ko‘maklashish vakolatlari.',
        paragraphs: [
          'Tojikiston Respublikasi fuqarosi qaysi davlatda bo‘lmasin, davlat himoyasi ostidadir. Elchixona va konsullik muassasalari fuqarolarning huquq va manfaatlarini himoya qilishga majbur.',
          'Agar pasport olib qo‘yilgan yoki yo‘qolgan bo‘lsa, konsullik shaxsni tasdiqlagandan so‘ng Tojikistonga qaytish guvohnomasini rasmiylashtiradi.',
        ],
        warningSigns: [
          'Ishchidan elchixona manzilini yashirish va bog‘lanishni taqiqlash',
          '«Pasportsiz konsullik yordam bermaydi» degan yolg‘on gaplarni tarqatish',
          'Diplomatik vakolatxonaga murojaat qilishga uringanda tahdid qilish',
        ],
        practicalTips: [
          'Safardan oldin Tojikiston TIV rasmiy saytidan borayotgan davlatdagi elchixona aloqalarini saqlab oling.',
          'Pasport seriyasi va raqamini xavfsiz joyda saqlang — bu qaytish hujjatini tezlashtiradi.',
        ],
        videoDuration: '03:30',
        videoChapters: [
          'Xorijda fuqarolarni himoya qilish',
          'Pasportsiz qaytish guvohnomasini olish',
          'Safardan oldin konsullik tayyorgarligi',
        ],
      },
      en: {
        title: 'Consular Assistance from Embassies and Missions of Tajikistan Abroad',
        summary:
          'Diplomatic powers to protect citizens abroad, issue return certificates when passports are lost or seized, and coordinate crisis aid.',
        paragraphs: [
          'Citizens of the Republic of Tajikistan remain under state protection wherever they travel. Embassies and consulates are mandated to assist nationals facing abuse or exploitation.',
          'If a passport is stolen or confiscated, a consulate verifies identity and issues an official return certificate while coordinating with local authorities.',
        ],
        warningSigns: [
          'Preventing workers from contacting their country’s embassy',
          'False claims that consulates cannot assist without the physical passport',
          'Hostile reactions from employers when asking for diplomatic contacts',
        ],
        practicalTips: [
          'Record official embassy contacts from the Ministry of Foreign Affairs website before departing.',
          'Memorize or securely store your passport number to expedite consular verification.',
        ],
        videoDuration: '03:30',
        videoChapters: [
          'Diplomatic Protection Abroad',
          'Return Certificates Without a Passport',
          'Pre-Departure Consular Checklist',
        ],
      },
    },
  },
  {
    id: 29,
    slug: 'right-to-material-moral-compensation',
    sections: ['legal'],
    categoryLabel: {
      tg: 'Ҷуброни зарар',
      ru: 'Возмещение ущерба',
      uz: 'Zararni qoplash huquqi',
      en: 'Compensation Rights',
    },
    publishedDate: '13.12.2026',
    officialSource: 'Кодекси граждании Ҷумҳурии Тоҷикистон ва Қонуни ҶТ № 1096',
    infographicTheme: 'justice',
    translations: {
      tg: {
        title: 'Ҳуқуқ ба ҷуброни зарари моддӣ ва маънавӣ тибқи қонунгузорӣ',
        summary:
          'Имконоти қонунии талаб кардани музди пардохтнашуда, хароҷоти табобат ва ҷуброни зарари маънавӣ аз гунаҳкорон.',
        paragraphs: [
          'Тибқи Кодекси граждании ҶТ ва Қонуни ҶТ № 1096, шахси аз савдои одамон зарардида ҳуқуқ дорад барои рӯёнидани зарари моддӣ (аз ҷумла музди меҳнати пардохтнашуда ва хароҷоти табобат) ва зарари маънавӣ ба суд муроҷиат намояд.',
          'Даъвои шаҳрвандӣ метавонад ҳам дар доираи парвандаи ҷиноятӣ ва ҳам ба таври алоҳида дар мурофиаи гражданӣ баррасӣ гардад.',
        ],
        warningSigns: [
          'Маҷбур кардани ҷабрдида ба имзои забонхати «даъво надорам» бар ивази раҳоӣ',
          'Баҳона овардан, ки гӯё бо набудани шартномаи расмӣ маош пардохт намешавад',
          'Хароҷоти иловагии беасоси «қарз» ба зиммаи коргар',
        ],
        practicalTips: [
          'Сабтҳои рӯзҳои корӣ, акси чекҳо ва маълумотномаҳои тиббиро нигоҳ доред.',
          'Барои омодасозии даъвои гражданӣ аз ёрии ҳуқуқшиносони ваколатдор истифода баред.',
        ],
        videoDuration: '03:20',
        videoChapters: [
          'Зарари моддӣ ва зарари маънавӣ дар қонун',
          'Тартиби пешниҳоди даъвои гражданӣ дар суд',
          'Нақши далелҳои ҳуҷҷатӣ ва тиббӣ',
        ],
      },
      ru: {
        title: 'Право на возмещение материального и морального вреда по законодательству',
        summary:
          'Законные механизмы взыскания невыплаченной заработной платы, расходов на лечение и компенсации морального вреда.',
        paragraphs: [
          'Согласно Гражданскому кодексу РТ и Закону РТ № 1096 пострадавший от торговли людьми вправе требовать возмещения материального ущерба (включая невыплаченный заработок и лечение) и компенсации морального вреда.',
          'Гражданский иск может быть заявлен как в рамках уголовного дела, так и в отдельном судебном порядке.',
        ],
        warningSigns: [
          'Принуждение подписать расписку «претензий не имею» в обмен на возврат паспорта',
          'Отказ оплачивать труд под предлогом отсутствия письменного договора',
          'Навязывание фиктивных долгов за проезд и питание',
        ],
        practicalTips: [
          'Сохраняйте данные о переработанных часах, переводах и медицинских расходах.',
          'Обратитесь к адвокату для корректного составления гражданского иска.',
        ],
        videoDuration: '03:20',
        videoChapters: [
          'Понятие материального и морального вреда',
          'Подача иска в уголовном и гражданском процессе',
          'Значение документальных доказательств',
        ],
      },
      uz: {
        title: 'Qonunchilikka muvofiq moddiy va ma’naviy zararni qoplash huquqi',
        summary:
          'To‘lanmagan ish haqi, davolanish xarajatlari va ma’naviy zarar uchun aybdorlardan tovon talab qilishning qonuniy yo‘llari.',
        paragraphs: [
          'Tojikiston Respublikasining Fuqarolik kodeksi va 1096-sonli Qonuniga binoan, odam savdosidan jabrlangan shaxs moddiy zarar (jumladan to‘lanmagan maosh va davolanish xarajatlari) hamda ma’naviy zararni undirish huquqiga ega.',
          'Fuqarolik da’vosi jinoyat ishi doirasida ham, alohida fuqarolik sudida ham ko‘rib chiqilishi mumkin.',
        ],
        warningSigns: [
          'Hujjatni qaytarish evaziga «hech qanday da’vom yo‘q» degan tilxat yozdirishga majburlash',
          'Yozma shartnoma yo‘qligini bahona qilib ish haqini bermaslik',
          'Yo‘l va yotoq uchun sun’iy qarz yuklash',
        ],
        practicalTips: [
          'Ishlangan kunlar, cheklar va tibbiy xarajatlar hujjatlarini saqlab qo‘ying.',
          'Da’vo arizasini to‘g‘ri tayyorlash uchun vakolatli huquqshunos yordamidan foydalaning.',
        ],
        videoDuration: '03:20',
        videoChapters: [
          'Moddiy va ma’naviy zarar tushunchasi',
          'Sudga da’vo kiritish tartibi',
          'Hujjatli dalillarning ahamiyati',
        ],
      },
      en: {
        title: 'Right to Compensation for Material and Moral Harm Under the Law',
        summary:
          'Legal pathways for recovering unpaid wages, medical expenses, and moral damages from perpetrators of trafficking.',
        paragraphs: [
          'Under the Civil Code of Tajikistan and Law No. 1096, victims of human trafficking have the right to seek restitution for material harm (such as unpaid wages and medical costs) as well as moral damages.',
          'Civil claims may be pursued alongside criminal prosecution or independently in civil court.',
        ],
        warningSigns: [
          'Forcing a victim to sign a waiver stating "no claims" to retrieve a passport',
          'Refusing payment by claiming no written contract existed',
          'Inventing inflated debt charges for transportation or food',
        ],
        practicalTips: [
          'Keep records of workdays, receipts, and healthcare bills.',
          'Consult qualified legal aid to prepare and file compensation claims.',
        ],
        videoDuration: '03:20',
        videoChapters: [
          'Material vs. Moral Damages',
          'Filing Claims in Court',
          'Preserving Financial & Medical Proof',
        ],
      },
    },
  },
  {
    id: 30,
    slug: 'prohibition-stigma-victim-blaming',
    sections: ['awareness', 'legal'],
    categoryLabel: {
      tg: 'Ахлоқ ва ҳифзи шаъни инсон',
      ru: 'Запрет стигматизации',
      uz: 'Kamsitish va ayblashni taqiqlash',
      en: 'Dignity & Anti-Stigma',
    },
    publishedDate: '13.12.2026',
    officialSource:
      'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон» ва меъёрҳои ахлоқии платформаи «ҲИМОЯ»',
    infographicTheme: 'family',
    translations: {
      tg: {
        title: 'Манъи табъиз ва айбдоркунии ҷабрдида дар ҷомеа ва расонаҳо',
        summary:
          'Масъулияти ахлоқӣ ва ҳуқуқии ҷомеа барои дастгирии одамони зарардида бидуни таҳқир, маҳкумкунӣ ё тамғазанӣ.',
        paragraphs: [
          'Айбдор кардани ҷабрдида («худаш гунаҳкор аст») яке аз монеаҳои бузургтаринест, ки одамонро аз муроҷиат барои наҷот бозмедорад. Мутобиқи Қонуни ҶТ № 1096, давлат ва ҷомеа бояд бархӯрди инсондӯстонаро нисбат ба қурбониён таъмин намоянд.',
          'Тибқи қоидаҳои платформаи «ҲИМОЯ», ҳама гуна таҳқир, паст задан ё айбдоркунии шахсони осебдида қатъиян манъ аст. Гуноҳ ва масъулияти ҷиноят пурра бар дӯши одамфурӯшон ва истисморгарон мебошад.',
        ],
        warningSigns: [
          'Гунаҳкор сохтани шахси фиребхӯрда дар сӯҳбатҳои оилавӣ ё шабакаҳои иҷтимоӣ',
          'Паҳн кардани лақабҳо ва маълумоти таҳқиромез дар бораи шахси баргашта',
          'Муносибати ғайрикасбӣ ё тамғазанӣ нисбат ба муроҷиаткунандагон',
        ],
        practicalTips: [
          'Дар сӯҳбат забони эҳтиромона ва дастгирикунанда истифода баред.',
          'Ба ҷавонон ва наздикон бифаҳмонед, ки муроҷиат барои кӯмак нишонаи ҷасорат ва ҳифзи ҳуқуқ аст.',
        ],
        videoDuration: '03:10',
        videoChapters: [
          'Зарари айбдоркунии ҷабрдида',
          'Масъулияти воқеӣ бар дӯши ҷинояткорон аст',
          'Эҷоди муҳити дастгирӣ дар оила ва ҷомеа',
        ],
      },
      ru: {
        title: 'Запрет дискриминации и обвинения пострадавшего в обществе и СМИ',
        summary:
          'Правовая и этическая обязанность общества поддерживать пострадавших без оскорблений, осуждения и стигматизации.',
        paragraphs: [
          'Обвинение пострадавшего («сам виноват») заставляет людей молчать и бояться просить помощи. Закон РТ № 1096 закрепляет принцип уважительного и недискриминационного отношения к жертвам.',
          'Правила платформы «ҲИМОЯ» категорически запрещают оскорбления, стигматизацию и обвинение пострадавших. Ответственность за преступление полностью лежит на организаторах и исполнителях эксплуатации.',
        ],
        warningSigns: [
          'Осуждение вернувшегося человека за пережитое насилие или обман',
          'Публикация унизительных комментариев и слухов в социальных сетях',
          'Отказ в поддержке по причине предвзятых стереотипов',
        ],
        practicalTips: [
          'Поддерживайте близких уважительным отношением без осуждающих вопросов.',
          'Пресекайте распространение оскорбительных комментариев о пострадавших.',
        ],
        videoDuration: '03:10',
        videoChapters: [
          'Почему обвинение жертвы опасно',
          'Ответственность лежит только на преступниках',
          'Культура поддержки и уважения',
        ],
      },
      uz: {
        title: 'Jamiyat va ommaviy axborot vositalarida jabrlanuvchini kamsitish va ayblashni taqiqlash',
        summary:
          'Jabrlangan insonlarni haqorat qilmasdan, qoralamasdan va kamsitmasdan qo‘llab-quvvatlashga doir huquqiy hamda axloqiy mas’uliyat.',
        paragraphs: [
          'Jabrlanuvchini ayblash («o‘zi aybdor») odamlarni yordam so‘rashdan qo‘rqib qolishiga olib keladi. Tojikiston Respublikasining 1096-sonli Qonuni jabrlanuvchilarga hurmat va kamsitmasdan munosabatda bo‘lishni belgilaydi.',
          '«ҲИМОЯ» platformasi qoidalariga ko‘ra, jabrlanuvchini kamsitish, haqorat qilish yoki ayblash qat’iyan taqiqlanadi. Jinoyat uchun javobgarlik to‘liq ekspluatatorlar zimmasidadir.',
        ],
        warningSigns: [
          'Qaytgan insonni boshidan kechirgan aldash yoki zo‘ravonlik uchun ayblash',
          'Ijtimoiy tarmoqlarda kamsituvchi izohlar va mish-mishlar tarqatish',
          'Noto‘g‘ri qarashlar sababli yordam ko‘rsatishdan bosh tortish',
        ],
        practicalTips: [
          'Yaqinlaringizga nisbatan hurmat va xayrixohlik bilan munosabatda bo‘ling.',
          'Yordam so‘rash ayb emas, balki qonuniy huquq ekanini tushuntiring.',
        ],
        videoDuration: '03:10',
        videoChapters: [
          'Jabrlanuvchini ayblashning zarari',
          'Mas’uliyat faqat jinoyatchilarda',
          'Oila va jamiyatda qo‘llab-quvvatlash muhiti',
        ],
      },
      en: {
        title: 'Prohibition of Discrimination and Victim-Blaming in Society and Media',
        summary:
          'Legal and ethical duty to treat trafficking survivors with dignity and reject humiliation, stigma, or victim-blaming.',
        paragraphs: [
          'Victim-blaming prevents people from seeking safety out of shame or fear. Tajikistan Law No. 1096 upholds humane, non-discriminatory treatment of all trafficking survivors.',
          'Under ҲИМОЯ platform rules, insulting, shaming, or blaming victims is strictly prohibited. Full moral and legal culpability rests solely with traffickers and exploiters.',
        ],
        warningSigns: [
          'Blaming returning citizens for having been deceived by recruiters',
          'Posting demeaning remarks or gossip about survivors online',
          'Withholding family or community support due to stigma',
        ],
        practicalTips: [
          'Speak with empathy and respect when someone shares safety concerns.',
          'Remind community members that seeking legal protection takes courage.',
        ],
        videoDuration: '03:10',
        videoChapters: [
          'Harm Caused by Victim-Blaming',
          'Culpability Rests with Traffickers',
          'Building Supportive Communities',
        ],
      },
    },
  },
];
