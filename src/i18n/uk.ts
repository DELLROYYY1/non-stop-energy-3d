export const uk = {
  header: {
    badge: '3D ENERGY SHOWCASE',
    brandTag: 'UA EDITION',
    resetView: 'Скинути ракурс',
    autoRotateOn: 'Автообертання: УВІМК',
    autoRotateOff: 'Автообертання: ВИМК',
  },
  sidebar: {
    brand: 'NON STOP',
    comingSoonBadge: 'Скоро',
    availableHint: '3D Готово',
  },
  drinkInfo: {
    tasteProfileLabel: 'Профіль смаку',
    legendTitle: 'Легенда смаку',
    specsTitle: 'Формула енергії',
    specs: {
      volume: 'Обʼєм',
      caffeine: 'Кофеїн',
      taurine: 'Таурин',
      vitamins: 'Вітаміни',
      calories: 'Енергія',
    },
  },
  scene: {
    dragHint: 'Покрути банку • Скрол для зуму',
    placeholderTitle: '3D-модель у розробці',
    placeholderSubtitle: 'Незабаром тут зʼявиться інтерактивна 3D-банка цього смаку',
  },
} as const;

export type TranslationDict = typeof uk;
