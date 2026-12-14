import type {LanguageCode} from '../types/domain';

type SourceTranslationMap = Record<string, Record<LanguageCode, string>>;

const OFFICIAL_SOURCE_TRANSLATIONS: SourceTranslationMap = {
  'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 1': {
    tg: 'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 1',
    ru: 'Закон РТ № 1096 «О противодействии торговле людьми и оказании помощи жертвам торговли людьми», статья 1',
    uz: 'TR Qonuni № 1096 «Odam savdosiga qarshi kurashish va odam savdosi qurbonlariga yordam ko‘rsatish to‘g‘risida», 1-modda',
    en: 'Law of the Republic of Tajikistan No. 1096 “On Combating Human Trafficking and Providing Assistance to Victims”, Article 1',
  },
  'Кодекси ҷиноятии Ҷумҳурии Тоҷикистон, моддаи 130¹': {
    tg: 'Кодекси ҷиноятии Ҷумҳурии Тоҷикистон, моддаи 130¹',
    ru: 'Уголовный кодекс Республики Таджикистан, статья 130¹',
    uz: 'Tojikiston Respublikasi Jinoyat kodeksi, 130¹-modda',
    en: 'Criminal Code of the Republic of Tajikistan, Article 130¹',
  },
  'Кодекси меҳнати Ҷумҳурии Тоҷикистон ва Қонуни ҶТ № 1096': {
    tg: 'Кодекси меҳнати Ҷумҳурии Тоҷикистон ва Қонуни ҶТ № 1096',
    ru: 'Трудовой кодекс Республики Таджикистан и Закон РТ № 1096',
    uz: 'Tojikiston Respublikasi Mehnat kodeksi va TR Qonuni № 1096',
    en: 'Labor Code of the Republic of Tajikistan and Law No. 1096',
  },
  'Қонуни ҶТ № 1096 ва Кодекси ҷиноятии ҶТ': {
    tg: 'Қонуни ҶТ № 1096 ва Кодекси ҷиноятии ҶТ',
    ru: 'Закон РТ № 1096 и Уголовный кодекс РТ',
    uz: 'TR Qonuni № 1096 va TR Jinoyat kodeksi',
    en: 'Tajikistan Law No. 1096 and Criminal Code of Tajikistan',
  },
  'Кодекси ҷиноятии ҶТ, моддаи 167 ва Қонуни ҶТ № 1096': {
    tg: 'Кодекси ҷиноятии ҶТ, моддаи 167 ва Қонуни ҶТ № 1096',
    ru: 'Уголовный кодекс РТ, статья 167 и Закон РТ № 1096',
    uz: 'TR Jinoyat kodeksi, 167-modda va TR Qonuni № 1096',
    en: 'Criminal Code of Tajikistan, Article 167 and Law No. 1096',
  },
  'Қонуни ҶТ № 1096 ва Кодекси ҷиноятии ҶТ, моддаи 130¹': {
    tg: 'Қонуни ҶТ № 1096 ва Кодекси ҷиноятии ҶТ, моддаи 130¹',
    ru: 'Закон РТ № 1096 и Уголовный кодекс РТ, статья 130¹',
    uz: 'TR Qonuni № 1096 va TR Jinoyat kodeksi, 130¹-modda',
    en: 'Tajikistan Law No. 1096 and Criminal Code Article 130¹',
  },
  'Хадамоти муҳоҷирати Вазорати меҳнат, муҳоҷират ва шуғли аҳолии ҶТ': {
    tg: 'Хадамоти муҳоҷирати Вазорати меҳнат, муҳоҷират ва шуғли аҳолии ҶТ',
    ru: 'Миграционная служба Министерства труда, миграции и занятости населения РТ',
    uz: 'TR Mehnat, migratsiya va aholi bandligi vazirligining Migratsiya xizmati',
    en: 'Migration Service under the Ministry of Labor, Migration and Employment of Tajikistan',
  },
  'Қонуни ҶТ № 1096, моддаи 15': {
    tg: 'Қонуни ҶТ № 1096, моддаи 15',
    ru: 'Закон РТ № 1096, статья 15',
    uz: 'TR Qonuni № 1096, 15-modda',
    en: 'Tajikistan Law No. 1096, Article 15',
  },
  'Дастурамали профилактикии «ҲИМОЯ» ва ВКД ҶТ': {
    tg: 'Дастурамали профилактикии «ҲИМОЯ» ва ВКД ҶТ',
    ru: 'Профилактическое руководство «ҲИМОЯ» и МВД РТ',
    uz: '«ҲИМОЯ» profilaktika yo‘riqnomasi va TR IIV',
    en: 'ҲИМОЯ Prevention Manual and Ministry of Internal Affairs of Tajikistan',
  },
  'Вазорати корҳои дохилии ҶТ ва Қонуни ҶТ № 1096': {
    tg: 'Вазорати корҳои дохилии ҶТ ва Қонуни ҶТ № 1096',
    ru: 'Министерство внутренних дел РТ и Закон РТ № 1096',
    uz: 'TR Ichki ishlar vazirligi va TR Qonuni № 1096',
    en: 'Ministry of Internal Affairs of Tajikistan and Law No. 1096',
  },
  'Кодекси ҷиноятии ҶТ, моддаи 130¹ ва Қонуни ҶТ № 1096': {
    tg: 'Кодекси ҷиноятии ҶТ, моддаи 130¹ ва Қонуни ҶТ № 1096',
    ru: 'Уголовный кодекс РТ, статья 130¹ и Закон РТ № 1096',
    uz: 'TR Jinoyat kodeksi, 130¹-modda va TR Qonuni № 1096',
    en: 'Criminal Code of Tajikistan, Article 130¹ and Law No. 1096',
  },
  'Қонуни ҶТ «Дар бораи иҷозатномадиҳӣ ба баъзе намудҳои фаъолият» ва Хадамоти муҳоҷират': {
    tg: 'Қонуни ҶТ «Дар бораи иҷозатномадиҳӣ ба баъзе намудҳои фаъолият» ва Хадамоти муҳоҷират',
    ru: 'Закон РТ «О лицензировании отдельных видов деятельности» и Миграционная служба',
    uz: 'TR «Ayrim faoliyat turlarini litsenziyalash to‘g‘risida»gi Qonuni va Migratsiya xizmati',
    en: 'Tajikistan Law “On Licensing Certain Types of Activities” and Migration Service',
  },
  'Кодекси меҳнати Ҷумҳурии Тоҷикистон': {
    tg: 'Кодекси меҳнати Ҷумҳурии Тоҷикистон',
    ru: 'Трудовой кодекс Республики Таджикистан',
    uz: 'Tojikiston Respublikasi Mehnat kodeksi',
    en: 'Labor Code of the Republic of Tajikistan',
  },
  'Кодекси ҷиноятии ҶТ, моддаи 130 ва 130¹': {
    tg: 'Кодекси ҷиноятии ҶТ, моддаи 130 ва 130¹',
    ru: 'Уголовный кодекс РТ, статьи 130 и 130¹',
    uz: 'TR Jinoyat kodeksi, 130 va 130¹-moddalar',
    en: 'Criminal Code of Tajikistan, Articles 130 and 130¹',
  },
  'Хадамоти муҳоҷирати ҶТ': {
    tg: 'Хадамоти муҳоҷирати ҶТ',
    ru: 'Миграционная служба РТ',
    uz: 'Tojikiston Respublikasi Migratsiya xizmati',
    en: 'Migration Service of the Republic of Tajikistan',
  },
  'Вазорати корҳои хориҷии ҶТ': {
    tg: 'Вазорати корҳои хориҷии ҶТ',
    ru: 'Министерство иностранных дел РТ',
    uz: 'Tojikiston Respublikasi Tashqi ishlar vazirligi',
    en: 'Ministry of Foreign Affairs of Tajikistan',
  },
  'Кодекси оилаи ҶТ ва Қонуни ҶТ № 1096': {
    tg: 'Кодекси оилаи ҶТ ва Қонуни ҶТ № 1096',
    ru: 'Семейный кодекс РТ и Закон РТ № 1096',
    uz: 'TR Oila kodeksi va TR Qonuni № 1096',
    en: 'Family Code of Tajikistan and Law No. 1096',
  },
  'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 16': {
    tg: 'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 16',
    ru: 'Закон РТ № 1096 «О противодействии торговле людьми и оказании помощи жертвам торговли людьми», статья 16',
    uz: 'TR Qonuni № 1096 «Odam savdosiga qarshi kurashish va odam savdosi qurbonlariga yordam ko‘rsatish to‘g‘risida», 16-modda',
    en: 'Tajikistan Law No. 1096 “On Combating Human Trafficking and Assisting Victims”, Article 16',
  },
  'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 17': {
    tg: 'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 17',
    ru: 'Закон РТ № 1096 «О противодействии торговле людьми и оказании помощи жертвам торговли людьми», статья 17',
    uz: 'TR Qonuni № 1096 «Odam savdosiga qarshi kurashish va odam savdosi qurbonlariga yordam ko‘rsatish to‘g‘risida», 17-modda',
    en: 'Tajikistan Law No. 1096 “On Combating Human Trafficking and Assisting Victims”, Article 17',
  },
  'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 19': {
    tg: 'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 19',
    ru: 'Закон РТ № 1096 «О противодействии торговле людьми и оказании помощи жертвам торговли людьми», статья 19',
    uz: 'TR Qonuni № 1096 «Odam savdosiga qarshi kurashish va odam savdosi qurbonlariga yordam ko‘rsatish to‘g‘risida», 19-modda',
    en: 'Tajikistan Law No. 1096 “On Combating Human Trafficking and Assisting Victims”, Article 19',
  },
  'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон» ва Кодекси ҷиноятии ҶТ': {
    tg: 'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон» ва Кодекси ҷиноятии ҶТ',
    ru: 'Закон РТ № 1096 «О противодействии торговле людьми и оказании помощи жертвам торговли людьми» и Уголовный кодекс РТ',
    uz: 'TR Qonuni № 1096 «Odam savdosiga qarshi kurashish va odam savdosi qurbonlariga yordam ko‘rsatish to‘g‘risida» va TR Jinoyat kodeksi',
    en: 'Tajikistan Law No. 1096 “On Combating Human Trafficking” and Criminal Code of Tajikistan',
  },
  'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 20': {
    tg: 'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 20',
    ru: 'Закон РТ № 1096 «О противодействии торговле людьми и оказании помощи жертвам торговли людьми», статья 20',
    uz: 'TR Qonuni № 1096 «Odam savdosiga qarshi kurashish va odam savdosi qurbonlariga yordam ko‘rsatish to‘g‘risida», 20-modda',
    en: 'Tajikistan Law No. 1096 “On Combating Human Trafficking and Assisting Victims”, Article 20',
  },
  'Кодекси мурофиавии ҷиноятии Ҷумҳурии Тоҷикистон': {
    tg: 'Кодекси мурофиавии ҷиноятии Ҷумҳурии Тоҷикистон',
    ru: 'Уголовно-процессуальный кодекс Республики Таджикистан',
    uz: 'Tojikiston Respublikasi Jinoyat-protsessual kodeksi',
    en: 'Criminal Procedure Code of the Republic of Tajikistan',
  },
  'Прокуратураи генералии Ҷумҳурии Тоҷикистон ва Вазорати корҳои дохилии Ҷумҳурии Тоҷикистон': {
    tg: 'Прокуратураи генералии Ҷумҳурии Тоҷикистон ва Вазорати корҳои дохилии Ҷумҳурии Тоҷикистон',
    ru: 'Генеральная прокуратура Республики Таджикистан и Министерство внутренних дел Республики Таджикистан',
    uz: 'Tojikiston Respublikasi Bosh prokuraturasi va Ichki ishlar vazirligi',
    en: 'General Prosecutor’s Office and Ministry of Internal Affairs of the Republic of Tajikistan',
  },
  'Вазорати корҳои хориҷии Ҷумҳурии Тоҷикистон': {
    tg: 'Вазорати корҳои хориҷии Ҷумҳурии Тоҷикистон',
    ru: 'Министерство иностранных дел Республики Таджикистан',
    uz: 'Tojikiston Respublikasi Tashqi ishlar vazirligi',
    en: 'Ministry of Foreign Affairs of the Republic of Tajikistan',
  },
  'Кодекси граждании Ҷумҳурии Тоҷикистон ва Қонуни ҶТ № 1096': {
    tg: 'Кодекси граждании Ҷумҳурии Тоҷикистон ва Қонуни ҶТ № 1096',
    ru: 'Гражданский кодекс Республики Таджикистан и Закон РТ № 1096',
    uz: 'Tojikiston Respublikasi Fuqarolik kodeksi va TR Qonuni № 1096',
    en: 'Civil Code of the Republic of Tajikistan and Law No. 1096',
  },
  'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон» ва меъёрҳои ахлоқии платформаи «ҲИМОЯ»': {
    tg: 'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон» ва меъёрҳои ахлоқии платформаи «ҲИМОЯ»',
    ru: 'Закон РТ № 1096 «О противодействии торговле людьми и оказании помощи жертвам» и этические стандарты платформы «ҲИМОЯ»',
    uz: 'TR Qonuni № 1096 «Odam savdosiga qarshi kurashish to‘g‘risida» va «ҲИМОЯ» platformasining axloqiy me’yorlari',
    en: 'Tajikistan Law No. 1096 “On Combating Human Trafficking” and ҲИМОЯ Ethical Standards',
  },
  'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 7': {
    tg: 'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон», моддаи 7',
    ru: 'Закон РТ № 1096 «О противодействии торговле людьми и оказании помощи жертвам торговли людьми», статья 7',
    uz: 'TR Qonuni № 1096 «Odam savdosiga qarshi kurashish va odam savdosi qurbonlariga yordam ko‘rsatish to‘g‘risida», 7-modda',
    en: 'Tajikistan Law No. 1096 “On Combating Human Trafficking and Assisting Victims”, Article 7',
  },
  'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон»': {
    tg: 'Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон»',
    ru: 'Закон РТ № 1096 «О противодействии торговле людьми и оказании помощи жертвам торговли людьми»',
    uz: 'TR Qonuni № 1096 «Odam savdosiga qarshi kurashish va odam savdosi qurbonlariga yordam ko‘rsatish to‘g‘risida»',
    en: 'Law of the Republic of Tajikistan No. 1096 “On Combating Human Trafficking and Providing Assistance to Victims”',
  },
  'Вазорати маориф ва илми ҶТ ва Вазорати корҳои дохилии Ҷумҳурии Тоҷикистон': {
    tg: 'Вазорати маориф ва илми ҶТ ва Вазорати корҳои дохилии Ҷумҳурии Тоҷикистон',
    ru: 'Министерство образования и науки РТ и Министерство внутренних дел РТ',
    uz: 'TR Ta’lim va fan vazirligi hamda TR Ichki ishlar vazirligi',
    en: 'Ministry of Education and Science and Ministry of Internal Affairs of Tajikistan',
  },
  'Вазорати маориф ва илми Ҷумҳурии Тоҷикистон': {
    tg: 'Вазорати маориф ва илми Ҷумҳурии Тоҷикистон',
    ru: 'Министерство образования и науки Республики Таджикистан',
    uz: 'Tojikiston Respublikasi Ta’lim va fan vazirligi',
    en: 'Ministry of Education and Science of the Republic of Tajikistan',
  },
  'Қонуни ҶТ «Дар бораи иттилоот» ва қоидаҳои ахлоқии платформаи «ҲИМОЯ»': {
    tg: 'Қонуни ҶТ «Дар бораи иттилоот» ва қоидаҳои ахлоқии платформаи «ҲИМОЯ»',
    ru: 'Закон РТ «Об информации» и этические правила платформы «ҲИМОЯ»',
    uz: 'TR «Axborot to‘g‘risida»gi Qonuni va «ҲИМОЯ» platformasi axloqiy qoidalari',
    en: 'Tajikistan Law “On Information” and ҲИМОЯ Ethical Standards',
  },
  'Қонуни ҶТ «Дар бораи ҳуқуқи муаллиф ва ҳуқуқҳои вобаста ба он»': {
    tg: 'Қонуни ҶТ «Дар бораи ҳуқуқи муаллиф ва ҳуқуқҳои вобаста ба он»',
    ru: 'Закон РТ «Об авторском праве и смежных правах»',
    uz: 'TR «Mualliflik huquqi va turdosh huquqlar to‘g‘risida»gi Qonuni',
    en: 'Tajikistan Law “On Copyright and Related Rights”',
  },
  'Маркази миллии қонунгузории назди Президенти Ҷумҳурии Тоҷикистон': {
    tg: 'Маркази миллии қонунгузории назди Президенти Ҷумҳурии Тоҷикистон',
    ru: 'Национальный центр законодательства при Президенте Республики Таджикистан',
    uz: 'Tojikiston Respublikasi Prezidenti huzuridagi Milliy qonunchilik markazi',
    en: 'National Center for Legislation under the President of the Republic of Tajikistan',
  },
  'Дастурамали профилактикии «ҲИМОЯ» ва Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон»': {
    tg: 'Дастурамали профилактикии «ҲИМОЯ» ва Қонуни ҶТ № 1096 «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон»',
    ru: 'Профилактическое руководство «ҲИМОЯ» и Закон РТ № 1096 «О противодействии торговле людьми и оказании помощи жертвам»',
    uz: '«ҲИМОЯ» profilaktika qo‘llanmasi va TR Qonuni № 1096 «Odam savdosiga qarshi kurashish to‘g‘risida»',
    en: 'ҲИМОЯ Prevention Manual and Tajikistan Law No. 1096 “On Combating Human Trafficking”',
  },
  'Кодекси граждании Ҷумҳурии Тоҷикистон': {
    tg: 'Кодекси граждании Ҷумҳурии Тоҷикистон',
    ru: 'Гражданский кодекс Республики Таджикистан',
    uz: 'Tojikiston Respublikasi Fuqarolik kodeksi',
    en: 'Civil Code of the Republic of Tajikistan',
  },
  'Қонуни ҶТ № 1096 ва Кодекси ҷиноятии Ҷумҳурии Тоҷикистон, моддаи 130¹': {
    tg: 'Қонуни ҶТ № 1096 ва Кодекси ҷиноятии Ҷумҳурии Тоҷикистон, моддаи 130¹',
    ru: 'Закон РТ № 1096 и Уголовный кодекс Республики Таджикистан, статья 130¹',
    uz: 'TR Qonuni № 1096 va Tojikiston Respublikasi Jinoyat kodeksi, 130¹-modda',
    en: 'Tajikistan Law No. 1096 and Criminal Code of Tajikistan, Article 130¹',
  },
  'Қонуни ҶТ № 1096, моддаи 19': {
    tg: 'Қонуни ҶТ № 1096, моддаи 19',
    ru: 'Закон РТ № 1096, статья 19',
    uz: 'TR Qonuni № 1096, 19-modda',
    en: 'Tajikistan Law No. 1096, Article 19',
  },
  'Қонуни ҶТ № 1096, моддаҳои 16–17': {
    tg: 'Қонуни ҶТ № 1096, моддаҳои 16–17',
    ru: 'Закон РТ № 1096, статьи 16–17',
    uz: 'TR Qonuni № 1096, 16–17-moddalar',
    en: 'Tajikistan Law No. 1096, Articles 16–17',
  },
  'Вазорати корҳои хориҷии ҶТ ва Қонуни ҶТ № 1096, моддаи 20': {
    tg: 'Вазорати корҳои хориҷии ҶТ ва Қонуни ҶТ № 1096, моддаи 20',
    ru: 'Министерство иностранных дел РТ и Закон РТ № 1096, статья 20',
    uz: 'TR Tashqi ishlar vazirligi va TR Qonuni № 1096, 20-modda',
    en: 'Ministry of Foreign Affairs of Tajikistan and Law No. 1096, Article 20',
  },
  'Қонуни ҶТ «Дар бораи иттилоот» ва меъёрҳои «ҲИМОЯ»': {
    tg: 'Қонуни ҶТ «Дар бораи иттилоот» ва меъёрҳои «ҲИМОЯ»',
    ru: 'Закон РТ «Об информации» и стандарты «ҲИМОЯ»',
    uz: 'TR «Axborot to‘g‘risida»gi Qonuni va «ҲИМОЯ» me’yorlari',
    en: 'Tajikistan Law “On Information” and ҲИМОЯ Standards',
  },
  'Маркази миллии қонунгузории назди Президенти ҶТ': {
    tg: 'Маркази миллии қонунгузории назди Президенти ҶТ',
    ru: 'Национальный центр законодательства при Президенте РТ',
    uz: 'TR Prezidenti huzuridagi Milliy qonunchilik markazi',
    en: 'National Center for Legislation under the President of Tajikistan',
  },
  'Қонуни ҶТ № 1096 ва меъёрҳои ахлоқии «ҲИМОЯ»': {
    tg: 'Қонуни ҶТ № 1096 ва меъёрҳои ахлоқии «ҲИМОЯ»',
    ru: 'Закон РТ № 1096 и этические стандарты «ҲИМОЯ»',
    uz: 'TR Qonuni № 1096 va «ҲИМОЯ» axloqiy me’yorlari',
    en: 'Tajikistan Law No. 1096 and ҲИМОЯ Ethical Standards',
  },
  'Дастурамали «ҲИМОЯ» ва Прокуратураи генералии ҶТ': {
    tg: 'Дастурамали «ҲИМОЯ» ва Прокуратураи генералии ҶТ',
    ru: 'Руководство «ҲИМОЯ» и Генеральная прокуратура РТ',
    uz: '«ҲИМОЯ» yo‘riqnomasi va TR Bosh prokuraturasi',
    en: 'ҲИМОЯ Manual and General Prosecutor’s Office of Tajikistan',
  },
};

export function getLocalizedOfficialSource(
  rawSource: string,
  language: LanguageCode
): string {
  const entry = OFFICIAL_SOURCE_TRANSLATIONS[rawSource];
  if (entry?.[language]) {
    return entry[language];
  }
  return rawSource;
}

export function getLocalizedBriefingWatermark(language: LanguageCode): {
  title: string;
  lawRef: string;
} {
  switch (language) {
    case 'ru':
      return {
        title: 'ҲИМОЯ · ТАДЖИКИСТАН',
        lawRef: 'ЗАКОН РТ № 1096',
      };
    case 'uz':
      return {
        title: 'ҲИМОЯ · TOJIKISTON',
        lawRef: 'TR QONUNI № 1096',
      };
    case 'en':
      return {
        title: 'ҲИМОЯ · TAJIKISTAN',
        lawRef: 'TAJIKISTAN LAW NO. 1096',
      };
    case 'tg':
    default:
      return {
        title: 'ҲИМОЯ · ТОҶИКИСТОН',
        lawRef: 'ҚОНУНИ ҶТ № 1096',
      };
  }
}

export const ALL_MAPPED_OFFICIAL_SOURCES = OFFICIAL_SOURCE_TRANSLATIONS;
