export type FlavorEmblemType =
  | 'stalker'
  | 'original'
  | 'jungle'
  | 'moonlight'
  | 'boost'
  | 'evolution'
  | 'ultra'
  | 'day'
  | 'night';

export interface DrinkSpecs {
  volume: string;
  caffeine: string;
  taurine: string;
  vitamins: string;
  calories: string;
}

export interface DrinkTheme {
  accentColor: string;
  secondaryColor: string;
  glowColor: string;
  bgGradient: string;
  rimLightPrimary: string;
  rimLightSecondary: string;
  particleColors: [string, string, string];
}

export interface DrinkLabelStyle {
  baseTopColor: string;
  baseBottomColor: string;
  stripeColor: string;
  accentTextColor: string;
  brandTitle: string;
  flavorTitle: string;
  subBadge: string;
  pattern: 'original' | 'jungle' | 'stalker';
}

export interface DrinkAssets {
  /** Path to optimized .glb model in public/models/ */
  modelPath?: string;
  /** Optional override diffuse texture for reskinning the base can geometry */
  labelTexturePath?: string;
  /** Optional path to a custom logo (.svg/.png) for the sidebar medallion */
  customLogoPath?: string;
  /** When true, clears weathered normal/roughness maps for clean retail flavors */
  resetSurfaceWear?: boolean;
  metalness: number;
  roughness: number;
  credit?: string;
}

export interface DrinkItem {
  id: string;
  brand: string;
  name: string;
  shortName: string;
  emblem: FlavorEmblemType;
  edition?: string;
  isAvailable: boolean;
  slogan: string;
  tasteProfile: string;
  description: string;
  legend: string;
  specs: DrinkSpecs;
  theme: DrinkTheme;
  labelStyle: DrinkLabelStyle;
  assets: DrinkAssets;
}

const makeGradient = (primary: string, secondary: string) =>
  `radial-gradient(circle at 72% 46%, ${primary}33 0%, ${secondary}1f 36%, rgba(5, 7, 13, 0.97) 76%)`;

export const DRINKS: DrinkItem[] = [
  {
    id: 'non-stop-stalker-2',
    brand: 'NON STOP',
    name: 'S.T.A.L.K.E.R. 2',
    shortName: 'STALKER 2',
    emblem: 'stalker',
    edition: 'LIMITED EDITION',
    isAvailable: true,
    slogan: 'ВИЖИВАЙ. ЗАРЯДЖАЙСЯ. ЙДИ ДАЛІ.',
    tasteProfile: 'Освіжаючий кавун • Легка ягідна кислинка • Іскристий фініш',
    description:
      'Лімітований випуск у колаборації зі всесвітом S.T.A.L.K.E.R. 2: Heart of Chornobyl. Соковитий кавуновий смак із потужною енергетичною формулою та вітамінним комплексом у металевій банці з артом сталкера.',
    legend:
      'За Периметром ніч не пробачає слабкості. Коли детектор пищить біля аномалії, а попереду ще кілометри туману й покинутих заводів — рятує лише холодний ковток NON STOP S.T.A.L.K.E.R. 2. Бурштиновий імпульс розганяє втому, повертає гостроту реакції та тримає пульс рівним до самого світанку над Зоною.',
    specs: {
      volume: '500 мл',
      caffeine: '32 мг / 100 мл',
      taurine: '400 мг / 100 мл',
      vitamins: 'B5, B6, B9, PP, C',
      calories: '42 ккал / 100 мл',
    },
    theme: {
      accentColor: '#FF7A1A',
      secondaryColor: '#52525B',
      glowColor: 'rgba(255, 122, 26, 0.42)',
      bgGradient:
        'radial-gradient(circle at 72% 46%, rgba(255, 122, 26, 0.22) 0%, rgba(20, 20, 22, 0.92) 45%, rgba(7, 7, 9, 0.98) 80%)',
      rimLightPrimary: '#FF7A1A',
      rimLightSecondary: '#94A3B8',
      particleColors: ['#FF7A1A', '#FDBA74', '#71717A'],
    },
    labelStyle: {
      baseTopColor: '#141416',
      baseBottomColor: '#27272A',
      stripeColor: '#FF7A1A',
      accentTextColor: '#ffffff',
      brandTitle: 'NON STOP',
      flavorTitle: 'S.T.A.L.K.E.R. 2',
      subBadge: 'LIMITED EDITION • 500 ML',
      pattern: 'stalker',
    },
    assets: {
      modelPath: '/models/non-stop-stalker.glb',
      metalness: 0.8,
      roughness: 0.25,
      credit: '3D Model: Alex_Bond (CC BY 4.0)',
    },
  },
  {
    id: 'non-stop-original',
    brand: 'NON STOP',
    name: 'ORIGINAL',
    shortName: 'Original',
    emblem: 'original',
    isAvailable: false,
    slogan: 'ЗАРЯД, ЩО НЕ ЗУПИНЯЄТЬСЯ',
    tasteProfile: 'Класичний тутті-фрутті • Цитрусова кислинка • Карамельний фініш',
    description:
      'Еталонний енергетичний смак із яскравим цитрусово-ягідним стартом і впізнаваною тонізуючою глибиною. Створений для нічних рейдів, дедлайнів та драйву без пауз.',
    legend:
      'Коли місто засинає, а неонові вивіски тільки набирають обертів — народжується ритм NON STOP. Синій кобальт тримає фокус холодним, як нічний асфальт після дощу, а вогняний помаранчевий імпульс бʼє прямо в кров.',
    specs: {
      volume: '500 мл',
      caffeine: '32 мг / 100 мл',
      taurine: '400 мг / 100 мл',
      vitamins: 'B3, B5, B6, B9',
      calories: '45 ккал / 100 мл',
    },
    theme: {
      accentColor: '#0088FF',
      secondaryColor: '#FF6B00',
      glowColor: 'rgba(0, 136, 255, 0.45)',
      bgGradient: makeGradient('#0088FF', '#FF6B00'),
      rimLightPrimary: '#0088FF',
      rimLightSecondary: '#FF6B00',
      particleColors: ['#0088FF', '#FF6B00', '#38BDF8'],
    },
    labelStyle: {
      baseTopColor: '#03122b',
      baseBottomColor: '#072b6b',
      stripeColor: '#ff6b00',
      accentTextColor: '#ffffff',
      brandTitle: 'NON STOP',
      flavorTitle: 'ORIGINAL',
      subBadge: 'ENERGY DRINK • 500 ML',
      pattern: 'original',
    },
    assets: {
      resetSurfaceWear: true,
      metalness: 0.72,
      roughness: 0.24,
    },
  },
  {
    id: 'non-stop-jungle',
    brand: 'NON STOP',
    name: 'JUNGLE',
    shortName: 'Jungle',
    emblem: 'jungle',
    isAvailable: false,
    slogan: 'ДИКА ЕНЕРГІЯ ТРОПІКІВ',
    tasteProfile: 'Екзотичний мікс • Маракуйя та лайм • Свіжий тропічний шлейф',
    description:
      'Вибухова хвиля тропічних фруктів із бадьорим цитрусовим акцентом. Ідеальний баланс солодкості та кислинки для спекотних днів і гучних вечорів.',
    legend:
      'Серед густих неонових джунглів мегаполіса виживає той, хто рухається швидше за тінь. Зелений спалах Jungle пробуджує первісний інстинкт швидкості та перетворює бетонні вулиці на власний маршрут.',
    specs: {
      volume: '500 мл',
      caffeine: '32 мг / 100 мл',
      taurine: '400 мг / 100 мл',
      vitamins: 'B3, B5, B6, B9',
      calories: '44 ккал / 100 мл',
    },
    theme: {
      accentColor: '#22C55E',
      secondaryColor: '#EAB308',
      glowColor: 'rgba(34, 197, 94, 0.42)',
      bgGradient: makeGradient('#22C55E', '#EAB308'),
      rimLightPrimary: '#22C55E',
      rimLightSecondary: '#EAB308',
      particleColors: ['#22C55E', '#86EFAC', '#FACC15'],
    },
    labelStyle: {
      baseTopColor: '#052e16',
      baseBottomColor: '#14532d',
      stripeColor: '#22c55e',
      accentTextColor: '#ffffff',
      brandTitle: 'NON STOP',
      flavorTitle: 'JUNGLE',
      subBadge: 'TROPICAL ENERGY • 500 ML',
      pattern: 'jungle',
    },
    assets: {
      resetSurfaceWear: true,
      metalness: 0.72,
      roughness: 0.24,
    },
  },
  {
    id: 'non-stop-moonlight',
    brand: 'NON STOP',
    name: 'MOONLIGHT',
    shortName: 'Moonlight',
    emblem: 'moonlight',
    edition: 'LIMITED EDITION',
    isAvailable: false,
    slogan: 'СВІТЛО КРІЗЬ ТЕМРЯВУ ЗОНИ',
    tasteProfile: 'Ожина та малина • Легка пряна нотка • Оксамитовий післясмак',
    description:
      'Загадковий ягідний профіль під знаком місячного сяйва. Глибокий смак темних лісових ягід із потужним зарядом кофеїну й таурину.',
    legend:
      'Коли над Зонами сходить фіолетовий місяць, звичайні орієнтири зникають. Moonlight — це маяк для тих, хто не боїться нічних переходів і бачить шлях там, де інші бачать лише темряву.',
    specs: {
      volume: '500 мл',
      caffeine: '32 мг / 100 мл',
      taurine: '400 мг / 100 мл',
      vitamins: 'B5, B6, B9, PP',
      calories: '43 ккал / 100 мл',
    },
    theme: {
      accentColor: '#A855F7',
      secondaryColor: '#3B82F6',
      glowColor: 'rgba(168, 85, 247, 0.45)',
      bgGradient: makeGradient('#A855F7', '#3B82F6'),
      rimLightPrimary: '#A855F7',
      rimLightSecondary: '#38BDF8',
      particleColors: ['#A855F7', '#D8B4FE', '#60A5FA'],
    },
    labelStyle: {
      baseTopColor: '#1e1b4b',
      baseBottomColor: '#3b0764',
      stripeColor: '#a855f7',
      accentTextColor: '#ffffff',
      brandTitle: 'NON STOP',
      flavorTitle: 'MOONLIGHT',
      subBadge: 'LIMITED EDITION • 500 ML',
      pattern: 'stalker',
    },
    assets: {
      resetSurfaceWear: true,
      metalness: 0.78,
      roughness: 0.22,
    },
  },
  {
    id: 'non-stop-boost',
    brand: 'NON STOP',
    name: 'BOOST',
    shortName: 'Boost',
    emblem: 'boost',
    isAvailable: false,
    slogan: 'МАКСИМАЛЬНЕ ПРИСКОРЕННЯ',
    tasteProfile: 'Вишня та гранат • Насичена терпкість • Вогняний фініш',
    description:
      'Концентрований рубіновий смак для моментів, коли потрібно увімкнути турборежим миттєво. Яскрава вишнева кислинка заряджає з першого ковтка.',
    legend:
      'Червона зона тахометра — не межа, а робочий режим. Boost створений для ривка на фінішній прямій, коли кожна секунда вирішує все.',
    specs: {
      volume: '500 мл',
      caffeine: '35 мг / 100 мл',
      taurine: '400 мг / 100 мл',
      vitamins: 'B3, B5, B6, B12',
      calories: '46 ккал / 100 мл',
    },
    theme: {
      accentColor: '#EF4444',
      secondaryColor: '#F97316',
      glowColor: 'rgba(239, 68, 68, 0.44)',
      bgGradient: makeGradient('#EF4444', '#F97316'),
      rimLightPrimary: '#EF4444',
      rimLightSecondary: '#FB923C',
      particleColors: ['#EF4444', '#FCA5A5', '#FB923C'],
    },
    labelStyle: {
      baseTopColor: '#450a0a',
      baseBottomColor: '#7f1d1d',
      stripeColor: '#ef4444',
      accentTextColor: '#ffffff',
      brandTitle: 'NON STOP',
      flavorTitle: 'BOOST',
      subBadge: 'TURBO ENERGY • 500 ML',
      pattern: 'original',
    },
    assets: {
      resetSurfaceWear: true,
      metalness: 0.74,
      roughness: 0.24,
    },
  },
  {
    id: 'non-stop-evolution',
    brand: 'NON STOP',
    name: 'EVOLUTION',
    shortName: 'Evolution',
    emblem: 'evolution',
    isAvailable: false,
    slogan: 'НОВИЙ РІВЕНЬ ФОКУСУ',
    tasteProfile: 'Ківі та зелене яблуко • Освіжаючий холод • Чистий баланс',
    description:
      'Освіжаючий смак ківі з хрусткою яблучною нотою. Розроблений для тривалої концентрації за кермом, у кодингу чи на ігровій арені.',
    legend:
      'Технології змінюються, а вимога до витривалості зростає. Evolution — це апгрейд твоєї продуктивності без зайвого шуму, чистий бірюзовий сигнал у потоці даних.',
    specs: {
      volume: '500 мл',
      caffeine: '32 мг / 100 мл',
      taurine: '400 мг / 100 мл',
      vitamins: 'B3, B5, B6, B9',
      calories: '41 ккал / 100 мл',
    },
    theme: {
      accentColor: '#06B6D4',
      secondaryColor: '#10B981',
      glowColor: 'rgba(6, 182, 212, 0.44)',
      bgGradient: makeGradient('#06B6D4', '#10B981'),
      rimLightPrimary: '#06B6D4',
      rimLightSecondary: '#34D399',
      particleColors: ['#06B6D4', '#67E8F9', '#34D399'],
    },
    labelStyle: {
      baseTopColor: '#083344',
      baseBottomColor: '#164e63',
      stripeColor: '#06b6d4',
      accentTextColor: '#ffffff',
      brandTitle: 'NON STOP',
      flavorTitle: 'EVOLUTION',
      subBadge: 'NEXT GEN • 500 ML',
      pattern: 'original',
    },
    assets: {
      resetSurfaceWear: true,
      metalness: 0.76,
      roughness: 0.22,
    },
  },
  {
    id: 'non-stop-ultra',
    brand: 'NON STOP',
    name: 'ULTRA',
    shortName: 'Ultra',
    emblem: 'ultra',
    isAvailable: false,
    slogan: 'ЧИСТА ЕНЕРГІЯ БЕЗ ЦУКРУ',
    tasteProfile: 'Білий грейпфрут • Крижаний цитрус • Нуль цукру',
    description:
      'Легкий, кришталево чистий цитрусовий смак без доданого цукру. Повна потужність кофеїну й вітамінів у сріблясто-білому виконанні.',
    legend:
      'Холодний метал і жодної зайвої деталі. Ultra створений для тих, хто тримає форму на максимумі й обирає чистий драйв без компромісів.',
    specs: {
      volume: '500 мл',
      caffeine: '32 мг / 100 мл',
      taurine: '400 мг / 100 мл',
      vitamins: 'B3, B5, B6, B12',
      calories: '3 ккал / 100 мл',
    },
    theme: {
      accentColor: '#E2E8F0',
      secondaryColor: '#38BDF8',
      glowColor: 'rgba(226, 232, 240, 0.36)',
      bgGradient: makeGradient('#94A3B8', '#38BDF8'),
      rimLightPrimary: '#F8FAFC',
      rimLightSecondary: '#38BDF8',
      particleColors: ['#F8FAFC', '#CBD5E1', '#38BDF8'],
    },
    labelStyle: {
      baseTopColor: '#1e293b',
      baseBottomColor: '#475569',
      stripeColor: '#e2e8f0',
      accentTextColor: '#0f172a',
      brandTitle: 'NON STOP',
      flavorTitle: 'ULTRA',
      subBadge: 'ZERO SUGAR • 500 ML',
      pattern: 'original',
    },
    assets: {
      resetSurfaceWear: true,
      metalness: 0.85,
      roughness: 0.18,
    },
  },
  {
    id: 'non-stop-day',
    brand: 'NON STOP',
    name: 'DAY',
    shortName: 'Day',
    emblem: 'day',
    isAvailable: false,
    slogan: 'ТВІЙ ДЕННИЙ СТАРТ',
    tasteProfile: 'Сонячний апельсин • Манго • Мʼяка цитрусова свіжість',
    description:
      'Яскравий денний заряд із нотами стиглого апельсина та манго. Допомагає легко влитися в ритм від самого ранку й не втрачати темп до вечора.',
    legend:
      'Перший промінь сонця над горизонтом задає темп усьому дню. NON STOP Day перетворює ранкову рутину на впевнений старт із першої хвилини.',
    specs: {
      volume: '500 мл',
      caffeine: '28 мг / 100 мл',
      taurine: '350 мг / 100 мл',
      vitamins: 'C, B3, B5, B6',
      calories: '42 ккал / 100 мл',
    },
    theme: {
      accentColor: '#FACC15',
      secondaryColor: '#FB923C',
      glowColor: 'rgba(250, 204, 21, 0.42)',
      bgGradient: makeGradient('#FACC15', '#FB923C'),
      rimLightPrimary: '#FACC15',
      rimLightSecondary: '#FB923C',
      particleColors: ['#FACC15', '#FDE047', '#FB923C'],
    },
    labelStyle: {
      baseTopColor: '#422006',
      baseBottomColor: '#713f12',
      stripeColor: '#facc15',
      accentTextColor: '#0f172a',
      brandTitle: 'NON STOP',
      flavorTitle: 'DAY',
      subBadge: 'DAYLIGHT FORMULA • 500 ML',
      pattern: 'original',
    },
    assets: {
      resetSurfaceWear: true,
      metalness: 0.72,
      roughness: 0.25,
    },
  },
  {
    id: 'non-stop-night',
    brand: 'NON STOP',
    name: 'NIGHT',
    shortName: 'Night',
    emblem: 'night',
    isAvailable: false,
    slogan: 'ВОЛОДАР НІЧНОГО РИТМУ',
    tasteProfile: 'Чорна смородина • Мʼятний холодок • Глибокий тонус',
    description:
      'Вечірньо-нічний мікс чорної смородини з легким охолоджуючим ефектом. Тримає ясність думок, коли годинник давно перевалив за північ.',
    legend:
      'Північ — це не кінець дня, а початок твоєї зміни. Night створений для нічних трас, студійних сесій і нескінченних вогнів великого міста.',
    specs: {
      volume: '500 мл',
      caffeine: '32 мг / 100 мл',
      taurine: '400 мг / 100 мл',
      vitamins: 'B3, B5, B6, B9',
      calories: '44 ккал / 100 мл',
    },
    theme: {
      accentColor: '#6366F1',
      secondaryColor: '#EC4899',
      glowColor: 'rgba(99, 102, 241, 0.45)',
      bgGradient: makeGradient('#6366F1', '#EC4899'),
      rimLightPrimary: '#6366F1',
      rimLightSecondary: '#EC4899',
      particleColors: ['#6366F1', '#A5B4FC', '#EC4899'],
    },
    labelStyle: {
      baseTopColor: '#1e1b4b',
      baseBottomColor: '#312e81',
      stripeColor: '#6366f1',
      accentTextColor: '#ffffff',
      brandTitle: 'NON STOP',
      flavorTitle: 'NIGHT',
      subBadge: 'NIGHT SHIFT • 500 ML',
      pattern: 'original',
    },
    assets: {
      resetSurfaceWear: true,
      metalness: 0.75,
      roughness: 0.24,
    },
  },
];
