import type {QuizQuestion} from '../types/domain';

export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: 'q1',
    topicId: 1,
    category: {
      tg: 'Асосҳои ҳуқуқӣ',
      ru: 'Правовые основы',
      uz: 'Huquqiy asoslar',
      en: 'Legal Foundations',
    },
    prompt: {
      tg: 'Агар корфармо ё миёнарав шиносномаи шуморо «барои бехатарӣ ё бақайдгирӣ» гирифта баргардондан нахоҳад, ин чӣ гуна нишона аст?',
      ru: 'Если работодатель или посредник забирает ваш паспорт «на хранение или для регистрации» и не возвращает его, о чём это свидетельствует?',
      uz: 'Agar ish beruvchi yoki vositachi pasportingizni «xavfsizlik yoki ro‘yxatga olish uchun» olib, qaytarib bermasa, bu nimaning belgisidir?',
      en: 'If an employer or recruiter takes your passport "for safekeeping or registration" and refuses to return it, what does this indicate?',
    },
    options: [
      {
        id: 'a',
        text: {
          tg: 'Тартиби маъмулии санҷиши ҳуҷҷат дар ҳамаи ширкатҳо',
          ru: 'Обычная процедура проверки документов во всех компаниях',
          uz: 'Barcha kompaniyalardagi oddiy hujjat tekshirish tartibi',
          en: 'A standard administrative verification step at all workplaces',
        },
      },
      {
        id: 'b',
        text: {
          tg: 'Нишонаи ҷиддии маҳдуд кардани озодӣ ва хатари савдои одамон',
          ru: 'Серьёзный признак ограничения свободы и риска торговли людьми',
          uz: 'Erkinlikni cheklash va odam savdosi xavfining jiddiy belgisi',
          en: 'A serious warning sign of freedom restriction and trafficking risk',
        },
      },
      {
        id: 'c',
        text: {
          tg: 'Шарти ҳатмии шартномаи меҳнатӣ дар хориҷа',
          ru: 'Обязательное условие трудового договора за границей',
          uz: 'Xorijdagi mehnat shartnomasining majburiy sharti',
          en: 'A mandatory clause in every foreign labor contract',
        },
      },
    ],
    correctOptionId: 'b',
    explanation: {
      tg: 'Нигоҳдории ғайриқонунии шиноснома воситаи маъмули фишор ва маҳрум кардан аз ҳаракати озод мебошад. Ҳеҷ корфармо ҳақ надорад шиносномаро мусодира кунад.',
      ru: 'Незаконное удержание паспорта — распространённый способ контроля и ограничения свободы. Работодатель не вправе изымать ваш паспорт.',
      uz: 'Pasportni noqonuniy ushlab turish erkinlikni cheklash va bosim o‘tkazishning keng tarqalgan usulidir. Hech bir ish beruvchi pasportni tortib olishga haqli emas.',
      en: 'Withholding a passport is a common method of coercion and restricting movement. No employer has the legal right to confiscate your passport.',
    },
    officialSource: 'Қонуни ҶТ № 1096 ва Кодекси ҷиноятии ҶТ, моддаи 130¹',
  },
  {
    id: 'q2',
    topicId: 39,
    category: {
      tg: 'Шартномаи меҳнатӣ',
      ru: 'Трудовой договор',
      uz: 'Mehnat shartnomasi',
      en: 'Employment Contracts',
    },
    prompt: {
      tg: 'Пеш аз имзои шартномаи меҳнатӣ дар хориҷа чӣ амал ҳатмӣ аст?',
      ru: 'Что обязательно нужно сделать перед подписанием трудового договора за рубежом?',
      uz: 'Xorijda mehnat shartnomasini imzolashdan oldin nima qilish shart?',
      en: 'What must you do before signing an employment contract abroad?',
    },
    options: [
      {
        id: 'a',
        text: {
          tg: 'Ба ваъдаи шифоҳӣ бовар карда, варақи холиро имзо гузоштан',
          ru: 'Поверить устному обещанию и подписать пустой бланк',
          uz: 'Og‘zaki va’daga ishonib, bo‘sh varaqqa imzo qo‘yish',
          en: 'Trust verbal assurances and sign an incomplete blank form',
        },
      },
      {
        id: 'b',
        text: {
          tg: 'Хондани пурраи матн бо забони фаҳмо, санҷиши иҷозатномаи ширкат ва нигоҳ доштани як нусхаи аслӣ',
          ru: 'Прочитать весь текст на понятном языке, проверить лицензию компании и сохранить один экземпляр',
          uz: 'Matnni tushunarli tilda to‘liq o‘qish, kompaniya litsenziyasini tekshirish va asl nusxani saqlash',
          en: 'Read the full text in a language you understand, verify company licensing, and keep an original copy',
        },
      },
      {
        id: 'c',
        text: {
          tg: 'Пардохти пешакии пули калон ба корти шахсии миёнарав',
          ru: 'Внести крупный аванс на личную карту посредника',
          uz: 'Vositachining shaxsiy kartasiga katta oldindan to‘lov o‘tkazish',
          en: 'Transfer a large upfront fee to a recruiter’s personal card',
        },
      },
    ],
    correctOptionId: 'b',
    explanation: {
      tg: 'Тибқи Кодекси граждании ҶТ, имзои ҳуҷҷати фаҳмо бо нусхаи аслӣ дар дасти коргар ҳуқуқи шуморо ҳифз мекунад.',
      ru: 'Согласно Гражданскому кодексу РТ, изучение договора на понятном языке и наличие собственного экземпляра защищают ваши права.',
      uz: 'Fuqarolik kodeksiga muvofiq, tushunarli tilda tuzilgan shartnomaning asl nusxasini o‘zingizda saqlash huquqlaringizni himoya qiladi.',
      en: 'Under the Civil Code, reading clear terms in an understandable language and keeping a signed copy protects your legal rights.',
    },
    officialSource: 'Кодекси граждании Ҷумҳурии Тоҷикистон',
  },
  {
    id: 'q3',
    topicId: 23,
    category: {
      tg: 'Махфияти ҷабрдида',
      ru: 'Конфиденциальность',
      uz: 'Maxfiylik himoyasi',
      en: 'Victim Privacy',
    },
    prompt: {
      tg: 'Оё дар шабакаҳои иҷтимоӣ ё расонаҳо нашр кардани ному насаб ва акси чеҳраи ҷабрдидаи савдои одамон бе иҷозати қонунӣ раво аст?',
      ru: 'Допустимо ли публиковать в соцсетях или СМИ имя и фотографию лица пострадавшего от торговли людьми?',
      uz: 'Ijtimoiy tarmoqlar yoki OAVda odam savdosi jabrlanuvchisining ismi va yuzi ko‘ringan suratini ruxsatsiz e’lon qilish mumkinmi?',
      en: 'Is it permissible to publish a trafficking victim’s name or identifiable photo on social media or news channels?',
    },
    options: [
      {
        id: 'a',
        text: {
          tg: 'Не, ошкор кардани шахсият ва чеҳраи ҷабрдида тибқи қонун ва қоидаҳои «ҲИМОЯ» қатъиян манъ аст',
          ru: 'Нет, раскрытие личности и лица пострадавшего строго запрещено законом и правилами «ҲИМОЯ»',
          uz: 'Yo‘q, jabrlanuvchining shaxsi va yuzini oshkor qilish qonun va «ҲИМОЯ» qoidalari bilan qat’iyan taqiqlangan',
          en: 'No, disclosing a victim’s identity or face is strictly prohibited by law and ҲИМОЯ rules',
        },
      },
      {
        id: 'b',
        text: {
          tg: 'Бале, агар мақсад танҳо ба даст овардани таваҷҷӯҳи бештар бошад',
          ru: 'Да, если цель — привлечь больше внимания аудитории',
          uz: 'Ha, agar maqsad faqat ko‘proq e’tibor jalb qilish bo‘lsa',
          en: 'Yes, if intended only to raise public attention online',
        },
      },
      {
        id: 'c',
        text: {
          tg: 'Бале, пас аз анҷоми сафар ҳама метавонанд аксҳоро паҳн кунанд',
          ru: 'Да, после возвращения можно свободно распространять фото',
          uz: 'Ha, safardan qaytgandan keyin suratlarni bemalol tarqatish mumkin',
          en: 'Yes, once the person returns home, any photo can be shared',
        },
      },
    ],
    correctOptionId: 'a',
    explanation: {
      tg: 'Моддаи 19 Қонуни ҶТ № 1096 махфияти пурраи маълумоти шахсии ҷабрдидаро кафолат медиҳад, то ӯ аз таъқиб ва табъиз эмин бошад.',
      ru: 'Статья 19 Закона РТ № 1096 гарантирует конфиденциальность сведений о пострадавшем для защиты от преследования и стигматизации.',
      uz: '1096-sonli Qonunning 19-moddasi jabrlanuvchini ta’qib va kamsitishdan asrash uchun shaxsiy ma’lumotlar maxfiyligini kafolatlaydi.',
      en: 'Article 19 of Law No. 1096 guarantees strict confidentiality of victim identity to prevent retaliation and social stigma.',
    },
    officialSource: 'Қонуни ҶТ № 1096, моддаи 19',
  },
  {
    id: 'q4',
    topicId: 24,
    category: {
      tg: 'Кафолати ҳуқуқӣ',
      ru: 'Правовые гарантии',
      uz: 'Huquqiy kafolatlar',
      en: 'Legal Protections',
    },
    prompt: {
      tg: 'Одамфурӯш таҳдид мекунад: «Ба полис муроҷиат кунӣ, туро барои гузаштани мӯҳлати бақайдгирӣ зиндонӣ мекунанд». Ин сухан чӣ гуна баҳогузорӣ мешавад?',
      ru: 'Вербовщик угрожает: «Пойдёшь в полицию — тебя самого посадят за просроченную регистрацию». Как оценивать эту угрозу?',
      uz: 'Yollovchi: «Politsiyaga borsang, ro‘yxat muddati o‘tgani uchun o‘zingni qamashadi» deb qo‘rqitmoqda. Bu gapga qanday qarash kerak?',
      en: 'A trafficker threatens: "If you go to the police, they will arrest you for an expired registration." How should you view this claim?',
    },
    options: [
      {
        id: 'a',
        text: {
          tg: 'Ин дуруст аст, бояд хомӯш истод',
          ru: 'Это правда, лучше молчать и подчиняться',
          uz: 'Bu to‘g‘ri, sukut saqlab itoat qilish kerak',
          en: 'It is true, so you should stay silent and comply',
        },
      },
      {
        id: 'b',
        text: {
          tg: 'Ин усули маъмулии тарсонидан ва фиреб аст; қонунгузорӣ ҷабрдидаро барои кирдорҳои маҷбурӣ ҳимоя мекунад',
          ru: 'Это типичный шантаж: закон защищает пострадавшего от ответственности за действия по принуждению',
          uz: 'Bu odatiy qo‘rqitish va aldash: qonun majburlash ostida qilingan harakatlar uchun jabrlanuvchini himoya qiladi',
          en: 'This is a classic intimidation tactic; the law shields coerced victims from punishment',
        },
      },
      {
        id: 'c',
        text: {
          tg: 'Агар коргар пул пардохт кунад, масъала ҳал мешавад',
          ru: 'Если заплатить штраф вербовщику, проблема решится',
          uz: 'Yollovchiga jarima to‘lansa, muammo hal bo‘ladi',
          en: 'Paying a fee to the recruiter will resolve the legal status',
        },
      },
    ],
    correctOptionId: 'b',
    explanation: {
      tg: 'Ҷабрдида барои кирдорҳое, ки дар натиҷаи маҷбуркунӣ ва мусодираи ҳуҷҷатҳо содир шудаанд, аз ҷавобгарӣ озод карда мешавад.',
      ru: 'Пострадавший освобождается от ответственности за нарушения, совершённые под принуждением и в условиях удержания документов.',
      uz: 'Hujjatlari tortib olingan va majburlash ostida qolgan jabrlanuvchi bunday harakatlar uchun javobgarlikdan ozod etiladi.',
      en: 'Trafficking victims are protected from punishment for unlawful acts or status violations resulting directly from coercion.',
    },
    officialSource: 'Қонуни ҶТ № 1096 ва Кодекси ҷиноятии ҶТ',
  },
  {
    id: 'q5',
    topicId: 21,
    category: {
      tg: 'Кӯмак ба ҷабрдидагон',
      ru: 'Помощь пострадавшим',
      uz: 'Jabrlanuvchilarga yordam',
      en: 'Victim Assistance',
    },
    prompt: {
      tg: 'Тибқи моддаи 16 Қонуни ҶТ № 1096, кадом намуди кӯмак ба ҷабрдидагони савдои одамон ройгон кафолат дода шудааст?',
      ru: 'Какие виды помощи бесплатно гарантируются пострадавшим от торговли людьми по статье 16 Закона РТ № 1096?',
      uz: 'Tojikiston Respublikasining 1096-sonli Qonuni 16-moddasiga ko‘ra odam savdosi jabrlanuvchilariga qaysi yordam turlari bepul kafolatlangan?',
      en: 'Under Article 16 of Tajikistan Law No. 1096, which types of assistance are guaranteed free of charge to victims?',
    },
    options: [
      {
        id: 'a',
        text: {
          tg: 'Кӯмаки ҳуқуқӣ, тиббӣ, равонӣ ва дастрасӣ ба паноҳгоҳи амн',
          ru: 'Юридическая, медицинская, психологическая помощь и безопасный приют',
          uz: 'Huquqiy, tibbiy, psixologik yordam va xavfsiz boshpana',
          en: 'Legal aid, medical care, psychological counseling, and safe shelter',
        },
      },
      {
        id: 'b',
        text: {
          tg: 'Танҳо маслиҳати шифоҳӣ дар истгоҳи роҳи оҳан',
          ru: 'Только устная справка на вокзале',
          uz: 'Faqat vokzalda og‘zaki ma’lumot berish',
          en: 'Only verbal directions at transit stations',
        },
      },
      {
        id: 'c',
        text: {
          tg: 'Хизматрасонӣ танҳо пас аз пардохти боҷи давлатӣ',
          ru: 'Услуги только после уплаты государственной пошлины',
          uz: 'Xizmatlar faqat davlat boji to‘langandan keyin',
          en: 'Services available only after paying an administrative fee',
        },
      },
    ],
    correctOptionId: 'a',
    explanation: {
      tg: 'Моддаҳои 16 ва 17 Қонуни ҶТ № 1096 ҳуқуқи ҷабрдидагонро ба ёрии ройгони тиббӣ, равонӣ, ҳуқуқӣ ва паноҳгоҳи муваққатӣ муқаррар мекунанд.',
      ru: 'Статьи 16 и 17 Закона РТ № 1096 закрепляют право на бесплатную медицинскую, психологическую, юридическую помощь и безопасное размещение.',
      uz: '1096-sonli Qonunning 16 va 17-moddalari bepul tibbiy, psixologik, huquqiy yordam va vaqtinchalik xavfsiz boshpana huquqini belgilaydi.',
      en: 'Articles 16 and 17 of Law No. 1096 guarantee free medical, psychological, and legal support along with safe temporary shelter.',
    },
    officialSource: 'Қонуни ҶТ № 1096, моддаҳои 16–17',
  },
  {
    id: 'q6',
    topicId: 28,
    category: {
      tg: 'Ҳимоя дар хориҷа',
      ru: 'Консульская помощь',
      uz: 'Konsullik himoyasi',
      en: 'Consular Support',
    },
    prompt: {
      tg: 'Агар шаҳрванди Ҷумҳурии Тоҷикистон дар хориҷа шиносномаи худро гум кунад ё онро кашида гиранд, ба куҷо бояд муроҷиат намояд?',
      ru: 'Куда должен обратиться гражданин Республики Таджикистан за рубежом при утере или изъятии паспорта?',
      uz: 'Tojikiston Respublikasi fuqarosi xorijda pasportini yo‘qotsa yoki tortib olinsa, qayerga murojaat qilishi kerak?',
      en: 'Where should a Tajikistan citizen abroad turn if their passport is lost or confiscated?',
    },
    options: [
      {
        id: 'a',
        text: {
          tg: 'Ба миёнаравони ғайрирасмӣ барои харидани ҳуҷҷати сохта',
          ru: 'К неофициальным посредникам за поддельной справкой',
          uz: 'Soxta hujjat sotib olish uchun norasmiy vositachilarga',
          en: 'To informal brokers offering forged travel papers',
        },
      },
      {
        id: 'b',
        text: {
          tg: 'Ба сафоратхона ё консулгарии Ҷумҳурии Тоҷикистон ва мақомоти маҳаллии ҳифзи ҳуқуқ',
          ru: 'В посольство или консульство Республики Таджикистан и местные органы правопорядка',
          uz: 'Tojikiston Respublikasining elchixonasi yoki konsulligi hamda mahalliy huquq-tartibot idoralariga',
          en: 'To the Embassy or Consulate of Tajikistan and local law enforcement',
        },
      },
      {
        id: 'c',
        text: {
          tg: 'Интизор шудан бе муроҷиат то анҷоми мавсим',
          ru: 'Молча ждать окончания сезона без обращений',
          uz: 'Murojaat qilmasdan mavsum tugashini kutish',
          en: 'Wait silently until the work season ends without contacting anyone',
        },
      },
    ],
    correctOptionId: 'b',
    explanation: {
      tg: 'Сафоратхонаҳо ва консулгариҳои ҶТ пас аз муайян кардани шахсият шаҳодатномаи бозгашт ба ватанро расмӣ мекунанд.',
      ru: 'Посольства и консульства РТ после подтверждения личности оформляют свидетельство на возвращение на родину.',
      uz: 'Tojikiston elchixonalari va konsulliklari shaxsni tasdiqlagach, vatanga qaytish guvohnomasini rasmiylashtiradi.',
      en: 'Tajikistan embassies and consulates verify identity and issue official return certificates to bring citizens home safely.',
    },
    officialSource: 'Вазорати корҳои хориҷии ҶТ ва Қонуни ҶТ № 1096, моддаи 20',
  },
  {
    id: 'q7',
    topicId: 35,
    category: {
      tg: 'Эътимоднокии маълумот',
      ru: 'Проверка информации',
      uz: 'Axborotni tekshirish',
      en: 'Source Verification',
    },
    prompt: {
      tg: 'Кадом аломат нишон медиҳад, ки иттилооти ҳуқуқӣ ё огоҳкунанда дар платформаи «ҲИМОЯ» боэътимод аст?',
      ru: 'Какой признак подтверждает достоверность правовой или профилактической информации?',
      uz: 'Huquqiy yoki ogohlantiruvchi ma’lumotning ishonchli ekanligini qaysi belgi tasdiqlaydi?',
      en: 'What indicates that a legal or safety briefing is verified and trustworthy?',
    },
    options: [
      {
        id: 'a',
        text: {
          tg: 'Мавҷудияти санаи дақиқ ва истинод ба қонун, кодекс ё мақоми расмии давлатӣ',
          ru: 'Наличие точной даты и ссылки на закон, кодекс или официальный государственный орган',
          uz: 'Aniq sana hamda qonun, kodeks yoki rasmiy davlat idorasiga havola mavjudligi',
          en: 'An exact date and explicit citation of a law, code, or state authority',
        },
      },
      {
        id: 'b',
        text: {
          tg: 'Ибораҳои ваҳмангез бо дархости «ҳатман ба ҳама фиристед» бе сана',
          ru: 'Тревожный заголовок с просьбой «срочно переслать всем» без даты',
          uz: 'Sanasiz «zudlik bilan hammaga yuboring» degan vahimali sarlavha',
          en: 'Alarmist language urging "forward to everyone" with no date',
        },
      },
      {
        id: 'c',
        text: {
          tg: 'Овозаи беноми паёмрасонҳо бидуни зикри сарчашма',
          ru: 'Анонимное сообщение из чата без указания источника',
          uz: 'Manbasi ko‘rsatilmagan noma’lum chat xabari',
          en: 'An anonymous forwarded chat rumor without attribution',
        },
      },
    ],
    correctOptionId: 'a',
    explanation: {
      tg: 'Дар «ҲИМОЯ» ҳар як мавод санаи дақиқ ва манбаи расмии қонунгузорӣ дорад; маълумоти беманбаъ ҳамчун тасдиқшуда нишон дода намешавад.',
      ru: 'Каждый материал в «ҲИМОЯ» содержит точную дату и ссылку на официальный источник; неподтверждённые слухи исключены.',
      uz: '«ҲИМОЯ»dagi har bir ma’lumot aniq sana va rasmiy manbaga ega; manbasiz mish-mishlar tasdiqlangan deb ko‘rsatilmaydi.',
      en: 'Every ҲИМОЯ entry cites an exact date and official legal source; unverified rumors are never presented as fact.',
    },
    officialSource: 'Қонуни ҶТ «Дар бораи иттилоот» ва меъёрҳои «ҲИМОЯ»',
  },
  {
    id: 'q8',
    topicId: 37,
    category: {
      tg: 'Бехатарии рақамӣ',
      ru: 'Цифровая безопасность',
      uz: 'Raqamli xavfsizlik',
      en: 'Digital Security',
    },
    prompt: {
      tg: 'Дар шабакаи иҷтимоӣ корфармои ношинос пеш аз мусоҳиба акси шиноснома ва селфии шуморо бо шиноснома дар даст талаб мекунад. Чӣ бояд кард?',
      ru: 'Незнакомый наниматель в чате просит прислать фото паспорта и селфи с ним для «бронирования места». Как поступить?',
      uz: 'Tarmoqda notanish ish beruvchi «joyni band qilish» uchun pasport rasmi va pasport ushlagan selfi yuborishni so‘ramoqdа. Nima qilish kerak?',
      en: 'An unverified recruiter asks you to send a passport photo and a selfie holding your ID to "reserve the job." What should you do?',
    },
    options: [
      {
        id: 'a',
        text: {
          tg: 'Дарҳол фиристодан, то кор аз даст наравад',
          ru: 'Срочно отправить, чтобы не упустить вакансию',
          uz: 'Ishdan quruq qolmaslik uchun darhol yuborish',
          en: 'Send immediately so you do not lose the offer',
        },
      },
      {
        id: 'b',
        text: {
          tg: 'Рад кардан, акс нафиристодан ва эътимоднокии ширкатро тавассути манбаъҳои расмӣ санҷидан',
          ru: 'Отказаться, не отправлять снимки и проверить организацию через официальные реестры',
          uz: 'Rad etish, surat yubormaslik va kompaniyani rasmiy manbalar orqali tekshirish',
          en: 'Refuse, send no images, and verify the organization through official channels',
        },
      },
      {
        id: 'c',
        text: {
          tg: 'Фиристодани акси шиносномаи аъзои дигари оила',
          ru: 'Отправить вместо своего паспорт родственника',
          uz: 'O‘zingiznikining o‘rniga oila a’zongiz pasportini yuborish',
          en: 'Send a family member’s passport instead',
        },
      },
    ],
    correctOptionId: 'b',
    explanation: {
      tg: 'Акси шиноснома дар дасти қаллобон метавонад барои сохтакории ҳуҷҷат, қарзи дурӯғин ва шантаж истифода шавад.',
      ru: 'Скан паспорта и селфи в руках мошенников используются для подлога, фиктивных долгов и кибершантажа.',
      uz: 'Pasport surati firibgarlar qo‘lida soxta qarzlar, hujjat qalbakilashtirish va shantaj uchun ishlatilishi mumkin.',
      en: 'Passport photos and ID selfies are routinely abused by scammers for identity fraud, fabricated debts, and blackmail.',
    },
    officialSource: 'Маркази миллии қонунгузории назди Президенти ҶТ',
  },
  {
    id: 'q9',
    topicId: 30,
    category: {
      tg: 'Дастгирии безарар',
      ru: 'Этичная поддержка',
      uz: 'Bezarar qo‘llab-quvvatlash',
      en: 'Respectful Support',
    },
    prompt: {
      tg: 'Вақте ки хешованд ё шиноси шумо пас аз ҳолати фиребу истисмор баргаштааст, муносибати дуруст кадом аст?',
      ru: 'Какое отношение является правильным, когда близкий или знакомый вернулся после ситуации обмана и эксплуатации?',
      uz: 'Yaqiningiz yoki tanishingiz aldash va ekspluatatsiya holatidan qaytganida to‘g‘ri munosabat qanday bo‘ladi?',
      en: 'What is the proper response when a relative or acquaintance returns after experiencing deception or exploitation?',
    },
    options: [
      {
        id: 'a',
        text: {
          tg: 'Айбдор кардани ӯ ва муҳокима бо ҳамсояҳо',
          ru: 'Упрекать его и обсуждать произошедшее с посторонними',
          uz: 'Uni ayblash va voqeani qo‘shnilarga yoyish',
          en: 'Blaming them and discussing the incident with neighbors',
        },
      },
      {
        id: 'b',
        text: {
          tg: 'Эҳтиром гузоштан, нигоҳ доштани махфият, айбдор накардан ва кӯмак барои гирифтани дастгирии расмии равониву ҳуқуқӣ',
          ru: 'Проявить уважение, сохранить конфиденциальность, не обвинять и помочь получить официальную поддержку',
          uz: 'Hurmat ko‘rsatish, maxfiylikni saqlash, ayblamaslik va rasmiy psixologik-huquqiy yordam olishga ko‘maklashish',
          en: 'Show respect, protect confidentiality, avoid blame, and assist in accessing official support',
        },
      },
      {
        id: 'c',
        text: {
          tg: 'Сабт кардани навори эътироф ва гузоштан дар интернет',
          ru: 'Записать видеорассказ и выложить в интернет',
          uz: 'Video yozib olib internetga joylash',
          en: 'Record a video confession and post it online',
        },
      },
    ],
    correctOptionId: 'b',
    explanation: {
      tg: 'Гунаҳкор танҳо шахсоне ҳастанд, ки фиреб ва истисморро содир кардаанд. Дастгирии боэҳтиром ба барқарорсозии зудтари инсон мусоидат мекунад.',
      ru: 'Вина лежит исключительно на организаторах эксплуатации. Уважительная поддержка без стигматизации помогает восстановлению.',
      uz: 'Aybdorlik faqat ekspluatatsiyani uyushtirgan shaxslarda. Hurmatga asoslangan qo‘llab-quvvatlash tiklanishni tezlashtiradi.',
      en: 'Responsibility rests exclusively with exploiters. Respectful, confidential support helps survivors recover safely.',
    },
    officialSource: 'Қонуни ҶТ № 1096 ва меъёрҳои ахлоқии «ҲИМОЯ»',
  },
  {
    id: 'q10',
    topicId: 38,
    category: {
      tg: 'Вокуниши фаврӣ',
      ru: 'Безопасное реагирование',
      uz: 'Tezkor va xavfsiz harakat',
      en: 'Safe Response',
    },
    prompt: {
      tg: 'Агар шиноси шумо дар хатари фаврии истисмор қарор дошта бошад, чӣ гуна кӯмак расонидан дурусттар аст?',
      ru: 'Как правильнее всего помочь знакомому, если он оказался в ситуации угрозы эксплуатации?',
      uz: 'Agar tanishingiz ekspluatatsiya xavfi ostida bo‘lsa, qanday yordam berish eng to‘g‘ri yo‘l hisoblanadi?',
      en: 'If an acquaintance faces an active threat of exploitation, what is the safest way to help?',
    },
    options: [
      {
        id: 'a',
        text: {
          tg: 'Дар танҳоӣ ба суроғаи гумонбарон рафта муноқиша кардан',
          ru: 'Одному отправиться к подозреваемым и вступить в конфликт',
          uz: 'Yolg‘iz gumonlanuvchilar manziliga borib janjal qilish',
          en: 'Go alone to confront suspected traffickers directly',
        },
      },
      {
        id: 'b',
        text: {
          tg: 'Маълумоти дақиқ (суроға, рақамҳо, паёмҳо)-ро эҳтиёткорона сабт намуда, фавран ба мақомоти ҳифзи ҳуқуқ ва консулгарӣ хабар додан',
          ru: 'Осторожно зафиксировать точные данные (адрес, контакты, переписку) и обратиться в правоохранительные органы или консульство',
          uz: 'Aniq ma’lumotlarni (manzil, raqamlar, yozishmalar) ehtiyotkorlik bilan saqlab, darhol huquq-tartibot organlari yoki konsullikka xabar berish',
          en: 'Carefully preserve exact details (address, contacts, messages) and notify law enforcement or consular authorities promptly',
        },
      },
      {
        id: 'c',
        text: {
          tg: 'Номи шиносатонро бо эълони ҷустуҷӯ дар гурӯҳҳои кушоди интернет гузоштан',
          ru: 'Опубликовать имя и данные знакомого в открытых пабликах',
          uz: 'Tanishingizning ismi va ma’lumotlarini ochiq internet guruhlarida e’lon qilish',
          en: 'Post the person’s full name and details in public social groups',
        },
      },
    ],
    correctOptionId: 'b',
    explanation: {
      tg: 'Муноқишаи худсарона ё паҳни иттилооти шахсӣ хатари ҷониро зиёд мекунад. Интиқоли маълумот ба мақомоти салоҳиятдор роҳи амнтарин аст.',
      ru: 'Самостоятельные стычки и огласка подвергают человека ещё большей опасности. Передача фактов властям — самый безопасный путь.',
      uz: 'O‘zboshimcha to‘qnashuv va oshkoralik xavfni oshiradi. Dalillarni vakolatli organlarga yetkazish eng xavfsiz yo‘ldir.',
      en: 'Direct confrontation or public exposure can escalate danger; channeling verified facts to authorities is the safest action.',
    },
    officialSource: 'Дастурамали «ҲИМОЯ» ва Прокуратураи генералии ҶТ',
  },
];
