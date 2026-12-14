import type {
  ActiveModuleDefinition,
  ModuleRegistryEntry,
  ReservedModuleSlot,
} from '../types/domain';

export const MODULE_REGISTRY: readonly ModuleRegistryEntry[] = [
  {
    slotIndex: 1,
    id: 'awareness',
    status: 'active',
    title: 'ОГОҲӢ ВА ПЕШГИРӢ',
    navLabel: 'Огоҳӣ ва пешгирӣ',
    shortDescription:
      'Маводи омӯзишӣ, аломатҳои огоҳкунанда, қоидаҳои муҳоҷирати бехатар ва шинохти фиребу истисмор.',
    hashPath: '#/awareness',
    accentTone: 'navy',
    phase3Scope: [
      'Роҳнамои пешгирӣ ва муҳоҷирати бехатари меҳнатӣ',
      'Аломатҳои асосии савдои одамон ва усулҳои фиреб',
      'Тавсияҳои амалӣ барои оилаҳо, ҷавонон ва муҳоҷирон',
    ],
  },
  {
    slotIndex: 2,
    id: 'legal',
    status: 'active',
    title: 'БАЗАИ ҲУҚУҚӢ',
    navLabel: 'Базаи ҳуқуқӣ',
    shortDescription:
      'Қонунгузории Ҷумҳурии Тоҷикистон, ҳуқуқу кафолатҳои ҷабрдидагон, масъулияти ҷиноятӣ ва манбаъҳои расмӣ.',
    hashPath: '#/legal',
    accentTone: 'gold',
    phase3Scope: [
      'Қонуни ҶТ «Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон»',
      'Шарҳи моддаи 130¹ Кодекси ҷиноятии Ҷумҳурии Тоҷикистон',
      'Ҳуқуқҳои қурбониёни савдои одамон ва ӯҳдадориҳои мақомот',
    ],
  },
  {
    slotIndex: 3,
    id: 'sos',
    status: 'active',
    title: 'АЛОҚА ВА SOS',
    navLabel: 'Алоқа ва SOS',
    shortDescription:
      'Дастури бехатарӣ дар ҳолати фавқулодда, тамосҳои тасдиқшудаи ниҳодҳои расмӣ ва дастрасии бехатар ба кӯмак.',
    hashPath: '#/sos',
    accentTone: 'red',
    phase3Scope: [
      'Феҳристи тамосҳои расмӣ бо тасдиқи дақиқи манбаъ',
      'Омодасозии бехатари тамос бо тасдиқи ҳатмии корбар',
      'Роҳнамои амали аввалия дар ҳолати хатар',
    ],
  },
  {
    slotIndex: 4,
    id: 'quiz',
    status: 'active',
    title: 'САНҶИШ',
    navLabel: 'Санҷиш',
    shortDescription:
      'Саволномаҳои таълимӣ барои санҷиши сатҳи дониш, таҳлили ҳолатҳои воқеӣ ва шарҳи ҳуқуқӣ.',
    hashPath: '#/quiz',
    accentTone: 'navy',
    phase3Scope: [
      'Машқҳои сенариявӣ оид ба шартномаи корӣ ва санадҳо',
      'Шарҳи фаврии ҳар як ҷавоб бо истинод ба манбаи расмӣ',
      'Натиҷаи санҷиш ва тавсияҳои омӯзишӣ',
    ],
  },
  {
    slotIndex: 5,
    id: 'settings',
    status: 'active',
    title: 'ТАНЗИМОТ',
    navLabel: 'Танзимот',
    shortDescription:
      'Интихоби забон, андозаи матн, намуди равшан/торик, дастрасӣ ва танзимоти махфияти барнома.',
    hashPath: '#/settings',
    accentTone: 'navy',
    phase3Scope: [
      'Идоракунии забон (Тоҷикӣ — асосӣ, омодагӣ ба Русӣ, Ӯзбекӣ, Англисӣ)',
      'Танзимоти дастрасӣ: андозаи ҳуруф ва контрасти баланд',
      'Танзимоти намуд (Равшан / Торик) ва тозакунии нигоҳдории маҳаллӣ',
    ],
  },
  {
    slotIndex: 6,
    status: 'reserved',
  },
  {
    slotIndex: 7,
    status: 'reserved',
  },
] as const;

export function getActiveModules(): ActiveModuleDefinition[] {
  return MODULE_REGISTRY.filter(
    (entry): entry is ActiveModuleDefinition => entry.status === 'active'
  );
}

export function getReservedSlots(): ReservedModuleSlot[] {
  return MODULE_REGISTRY.filter(
    (entry): entry is ReservedModuleSlot => entry.status === 'reserved'
  );
}

export function getActiveModuleById(
  id: string
): ActiveModuleDefinition | undefined {
  return getActiveModules().find((mod) => mod.id === id);
}
