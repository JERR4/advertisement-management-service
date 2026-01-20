const CATEGORY_PALETTE = [
  '#4caf50', // зелёный — Электроника
  '#2196f3', // синий — Недвижимость
  '#ff9800', // оранжевый — Транспорт
  '#9c27b0', // фиолетовый — Работа
  '#009688', // бирюзовый — Услуги
  '#f44336', // красный — Животные
  '#3f51b5', // индиго — Мода
  '#795548', // коричневый — Детское
];

const CATEGORY_INDEX: Record<string, number> = {
  Электроника: 0,
  Недвижимость: 1,
  Транспорт: 2,
  Работа: 3,
  Услуги: 4,
  Животные: 5,
  Мода: 6,
  Детское: 7,
};

export const getCategoryColor = (name: string): string => {
  if (CATEGORY_INDEX[name] !== undefined) {
    return CATEGORY_PALETTE[CATEGORY_INDEX[name]];
  }

  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) | 0;
  }

  return CATEGORY_PALETTE[Math.abs(hash) % CATEGORY_PALETTE.length];
};
