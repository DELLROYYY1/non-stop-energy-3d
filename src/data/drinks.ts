export type FlavorEmblemType =
  | 'stalker'
  | 'original'
  | 'zero'
  | 'jungle'
  | 'boost'
  | 'zoom'
  | 'splash'
  | 'spark'
  | 'stalkerRed'
  | 'shotOriginal'
  | 'shotOrange'
  | 'shotTropic'
  | 'twentyYears';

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
  /** Optional override glTF metallicRoughness (ORM) texture for reskinning */
  metallicRoughnessPath?: string;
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

const BASE_URL = import.meta.env.BASE_URL;
export const withBase = (path: string) =>
  `${BASE_URL}${path.replace(/^\/+/, '')}`;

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
      modelPath: withBase('models/non-stop-stalker.glb'),
      metalness: 0.8,
      roughness: 0.25,
      credit: '3D Model: Alex_Bond (CC BY 4.0)',
    },
  },
  {
    id: 'non-stop-20-years',
    brand: 'NON STOP',
    name: '20 YEARS EDITION',
    shortName: '20 YEARS',
    emblem: 'twentyYears',
    edition: 'LIMITED EDITION',
    isAvailable: true,
    slogan: '20 YEARS. NO PAUSE. NO PLANS TO STOP.',
    tasteProfile: 'Соковита вишня (2% соку) • Екстракт какао-бобів • Іскриста ягідна глибина',
    description:
      'Лімітований ювілейний випуск до 20-річчя бренду NON STOP™. Насичений смак із додаванням концентрованого вишневого соку (2%) та екстракту какао-бобів, підсилений таурином, кофеїном, L-карнітином і вітамінами групи B.',
    legend:
      'Двадцять років без пауз і без планів зупинятися. Ювілейний NON STOP 20 YEARS EDITION поєднує вибухову ягідну енергію вишні з оксамитовою нотою какао-бобів — яскраве конфеті драйву в кожному ковтку.',
    specs: {
      volume: '500 мл',
      caffeine: '32 мг / 100 мл',
      taurine: '400 мг / 100 мл',
      vitamins: 'B3, B5, B6, B9',
      calories: '45 ккал / 100 мл',
    },
    theme: {
      accentColor: '#F43F5E',
      secondaryColor: '#FB923C',
      glowColor: 'rgba(244, 63, 94, 0.42)',
      bgGradient: makeGradient('#F43F5E', '#FB923C'),
      rimLightPrimary: '#F43F5E',
      rimLightSecondary: '#FDBA74',
      particleColors: ['#F43F5E', '#FB923C', '#FDE047'],
    },
    labelStyle: {
      baseTopColor: '#D4D4D8',
      baseBottomColor: '#A1A1AA',
      stripeColor: '#F43F5E',
      accentTextColor: '#18181B',
      brandTitle: 'NON STOP',
      flavorTitle: '20 YEARS EDITION',
      subBadge: 'LIMITED EDITION • 500 ML',
      pattern: 'original',
    },
    assets: {
      modelPath: withBase('models/non-stop-stalker.glb'),
      labelTexturePath: withBase('textures/non-stop-20-years-baseColor.png'),
      metallicRoughnessPath: withBase('textures/non-stop-20-years-metallicRoughness.png'),
      metalness: 1.0,
      roughness: 1.0,
    },
  },
  {
    id: 'non-stop-original',
    brand: 'NON STOP',
    name: 'ORIGINAL',
    shortName: 'ORIGINAL',
    emblem: 'original',
    edition: 'HIGH PERFORMANCE',
    isAvailable: true,
    slogan: 'ЕФЕКТ ВРАЖАЄ. СПРАВЖНІЙ ЕТАЛОН БАДЬОРОСТІ.',
    tasteProfile: 'Чистий золотавий колір • Глибокий ягідно-травʼяний смак • Фірмова кислинка',
    description:
      'Класичний флагманський енергетик NON STOP™. Глибокий ягідно-травʼяний профіль із фірмовою освіжаючою кислинкою, підвищеним вмістом кофеїну, таурином та вітамінним комплексом C, PP, B5, B6, B9.',
    legend:
      'Справжній еталон бадьорості для твого безперервного руху. Небесно-блакитний імпульс тримає фокус гострим, коли день переходить у ніч, а ритм мегаполіса вимагає повної віддачі.',
    specs: {
      volume: '500 мл',
      caffeine: '32 мг / 100 мл',
      taurine: '400 мг / 100 мл',
      vitamins: 'C, PP, B5, B6, B9',
      calories: '42 ккал / 100 мл',
    },
    theme: {
      accentColor: '#56AFE8',
      secondaryColor: '#E02030',
      glowColor: 'rgba(86, 175, 232, 0.44)',
      bgGradient: makeGradient('#56AFE8', '#1D4ED8'),
      rimLightPrimary: '#56AFE8',
      rimLightSecondary: '#93C5FD',
      particleColors: ['#56AFE8', '#8AD4E6', '#E02030'],
    },
    labelStyle: {
      baseTopColor: '#0F172A',
      baseBottomColor: '#1E293B',
      stripeColor: '#56AFE8',
      accentTextColor: '#FFFFFF',
      brandTitle: 'NON STOP',
      flavorTitle: 'ORIGINAL',
      subBadge: 'HIGH PERFORMANCE • 500 ML',
      pattern: 'original',
    },
    assets: {
      modelPath: withBase('models/non-stop-stalker.glb'),
      labelTexturePath: withBase('textures/non-stop-original-baseColor.png'),
      metallicRoughnessPath: withBase('textures/non-stop-original-metallicRoughness.png'),
      metalness: 1.0,
      roughness: 1.0,
      credit: '3D Model: Alex_Bond (CC BY 4.0) • Original Texture',
    },
  },
  {
    id: 'non-stop-original-zero',
    brand: 'NON STOP',
    name: 'ORIGINAL ZERO SUGAR',
    shortName: 'ZERO SUGAR',
    emblem: 'zero',
    edition: 'БЕЗ ЦУКРУ',
    isAvailable: true,
    slogan: 'МАКСИМУМ ДРАЙВУ — НУЛЬ ЦУКРУ.',
    tasteProfile: 'Класичний смак NON STOP • Приємна легкість • 0% цукру',
    description:
      'Унікальна дієтична формула без цукру, що зберігає фірмовий глибокий смак класичного NON STOP із приємною солодкістю та без зайвих калорій.',
    legend:
      'Крижана чистота без компромісів. Коли потрібна чиста енергія кофеїну, таурину, L-карнітину та вітамінів групи B, але без жодного грама цукру.',
    specs: {
      volume: '250 / 500 мл',
      caffeine: '32 мг / 100 мл',
      taurine: 'Таурин + L-карнітин',
      vitamins: 'C, B3, B5, B6, B9',
      calories: '2 ккал / 100 мл (Без цукру)',
    },
    theme: {
      accentColor: '#00D8F7',
      secondaryColor: '#DC141E',
      glowColor: 'rgba(0, 216, 247, 0.42)',
      bgGradient: makeGradient('#00D8F7', '#0284C7'),
      rimLightPrimary: '#00D8F7',
      rimLightSecondary: '#DC141E',
      particleColors: ['#00D8F7', '#E0F2FE', '#DC141E'],
    },
    labelStyle: {
      baseTopColor: '#1E293B',
      baseBottomColor: '#334155',
      stripeColor: '#00D8F7',
      accentTextColor: '#FFFFFF',
      brandTitle: 'NON STOP',
      flavorTitle: 'ZERO SUGAR',
      subBadge: 'ZERO SUGAR • БЕЗ ЦУКРУ',
      pattern: 'original',
    },
    assets: {
      modelPath: withBase('models/non-stop-stalker.glb'),
      labelTexturePath: withBase('textures/non-stop-zero-baseColor.png'),
      metallicRoughnessPath: withBase('textures/non-stop-zero-metallicRoughness.png'),
      metalness: 1.0,
      roughness: 1.0,
      credit: '3D Model: Alex_Bond (CC BY 4.0) • Zero Sugar Texture',
    },
  },
  {
    id: 'non-stop-jungle',
    brand: 'NON STOP',
    name: 'JUNGLE',
    shortName: 'JUNGLE',
    emblem: 'jungle',
    edition: 'HIGH PERFORMANCE',
    isAvailable: true,
    slogan: 'ТВІЙ ПРОВІДНИК У ШАЛЕНОМУ РИТМІ ДНЯ.',
    tasteProfile: 'Стигла дика суниця • Прохолодна мʼята • Освіжаючий фініш',
    description:
      'Яскравий, максимально освіжаючий смак, де соковиті нотки стиглої суниці гармонійно поєднуються з прохолодною мʼятою та функціональним комплексом вітамінів групи B.',
    legend:
      'Коли бетонні джунглі розжарюються від темпу подій, один ковток NON STOP Jungle приносить хвилю дикої суниці та крижаної мʼяти, заряджаючи на нові звершення.',
    specs: {
      volume: '250 / 500 / 750 мл',
      caffeine: '32 мг / 100 мл',
      taurine: 'Таурин + L-карнітин',
      vitamins: 'C, PP, B5, B6, B9',
      calories: '42 ккал / 100 мл',
    },
    theme: {
      accentColor: '#027648',
      secondaryColor: '#6ED400',
      glowColor: 'rgba(110, 212, 0, 0.42)',
      bgGradient: makeGradient('#027648', '#6ED400'),
      rimLightPrimary: '#10B981',
      rimLightSecondary: '#84CC16',
      particleColors: ['#027648', '#6ED400', '#A3E635'],
    },
    labelStyle: {
      baseTopColor: '#052E16',
      baseBottomColor: '#14532D',
      stripeColor: '#6ED400',
      accentTextColor: '#FFFFFF',
      brandTitle: 'NON STOP',
      flavorTitle: 'JUNGLE',
      subBadge: 'HIGH PERFORMANCE • 500 ML',
      pattern: 'jungle',
    },
    assets: {
      modelPath: withBase('models/non-stop-stalker.glb'),
      labelTexturePath: withBase('textures/non-stop-jungle-baseColor.png'),
      metallicRoughnessPath: withBase('textures/non-stop-jungle-metallicRoughness.png'),
      metalness: 1.0,
      roughness: 1.0,
      credit: '3D Model: Alex_Bond (CC BY 4.0) • Jungle Texture',
    },
  },
  {
    id: 'non-stop-boost',
    brand: 'NON STOP',
    name: 'BOOST',
    shortName: 'BOOST',
    emblem: 'boost',
    edition: 'HIGH PERFORMANCE',
    isAvailable: true,
    slogan: 'ТВІЙ ВИБІР ДЛЯ ЯСКРАВОГО ТА НЕСТАНДАРТНОГО ДНЯ.',
    tasteProfile: 'Солодкий ананас • Екзотичне лічі • Гуава та пряний розмарин • Хвойний післясмак',
    description:
      'Ідеальний кисло-солодкий баланс тропіків і трав: солодкий ананас та екзотичне лічі доповнені гуавою, пряним акцентом розмарину та витонченою хвойною свіжістю.',
    legend:
      'Нестандартне поєднання для тих, хто не шукає простих маршрутів. Фіолетовий буст розкривається багатошаровим букетом і тримає драйв на піку обертів.',
    specs: {
      volume: '250 / 500 мл',
      caffeine: '32 мг / 100 мл',
      taurine: 'Таурин + L-карнітин',
      vitamins: 'C, PP, B5, B6, B9',
      calories: '42 ккал / 100 мл',
    },
    theme: {
      accentColor: '#602094',
      secondaryColor: '#A81662',
      glowColor: 'rgba(168, 22, 98, 0.44)',
      bgGradient: makeGradient('#602094', '#A81662'),
      rimLightPrimary: '#8B5CF6',
      rimLightSecondary: '#EC4899',
      particleColors: ['#602094', '#A81662', '#C084FC'],
    },
    labelStyle: {
      baseTopColor: '#2E1065',
      baseBottomColor: '#4C1D95',
      stripeColor: '#A81662',
      accentTextColor: '#FFFFFF',
      brandTitle: 'NON STOP',
      flavorTitle: 'BOOST',
      subBadge: 'HIGH PERFORMANCE • 250 / 500 ML',
      pattern: 'original',
    },
    assets: {
      modelPath: withBase('models/non-stop-stalker.glb'),
      labelTexturePath: withBase('textures/non-stop-boost-baseColor.png'),
      metallicRoughnessPath: withBase('textures/non-stop-boost-metallicRoughness.png'),
      metalness: 1.0,
      roughness: 1.0,
      credit: '3D Model: Alex_Bond (CC BY 4.0) • Boost Texture',
    },
  },
  {
    id: 'non-stop-zoom',
    brand: 'NON STOP',
    name: 'ZOOM',
    shortName: 'ZOOM',
    emblem: 'zoom',
    edition: 'HIGH PERFORMANCE',
    isAvailable: true,
    slogan: 'ЗУМ НА МАКСИМАЛЬНУ КОНЦЕНТРАЦІЮ!',
    tasteProfile: 'Насичений червоний колір • Соковитий солодкий кавун • Прохолодна мʼята',
    description:
      'Надійне паливо для тих, хто завжди рухається до своєї мети. Яскравий смак стиглого солодкого кавуна з прохолодною мʼятою та збалансованою формулою енергетичних компонентів і вітамінів.',
    legend:
      'Коли завдання вимагає лазерного фокусу, Zoom відсікає зайвий шум. Соковита кавунова хвиля та мʼятна прохолода налаштовують розум на максимальну концентрацію.',
    specs: {
      volume: '250 / 500 мл',
      caffeine: '32 мг / 100 мл',
      taurine: 'Таурин + L-карнітин',
      vitamins: 'B3, B5, B6, B9',
      calories: '41 ккал / 100 мл',
    },
    theme: {
      accentColor: '#038674',
      secondaryColor: '#FA4130',
      glowColor: 'rgba(3, 134, 116, 0.44)',
      bgGradient: makeGradient('#038674', '#FA4130'),
      rimLightPrimary: '#14B8A6',
      rimLightSecondary: '#FF6751',
      particleColors: ['#038674', '#5EEAD4', '#FA4130'],
    },
    labelStyle: {
      baseTopColor: '#0B3833',
      baseBottomColor: '#038674',
      stripeColor: '#FA4130',
      accentTextColor: '#FFFFFF',
      brandTitle: 'NON STOP',
      flavorTitle: 'ZOOM',
      subBadge: 'HIGH PERFORMANCE • 250 / 500 ML',
      pattern: 'original',
    },
    assets: {
      modelPath: withBase('models/non-stop-stalker.glb'),
      labelTexturePath: withBase('textures/non-stop-zoom-baseColor.png'),
      metallicRoughnessPath: withBase('textures/non-stop-zoom-metallicRoughness.png'),
      metalness: 1.0,
      roughness: 1.0,
      credit: '3D Model: Alex_Bond (CC BY 4.0) • Zoom Texture',
    },
  },
  {
    id: 'non-stop-splash',
    brand: 'NON STOP',
    name: 'SPLASH JUICE SERIES',
    shortName: 'SPLASH',
    emblem: 'splash',
    edition: 'JUICE SERIES',
    isAvailable: true,
    slogan: 'ЕНЕРГІЯ СОКОВИТОГО МУЛЬТИФРУКТУ.',
    tasteProfile: 'Насичений мультифруктовий смак • Доданий натуральний сік • Мʼяка глибина',
    description:
      'Енергетик із серії Juice Series із додаванням натурального соку. Насичений мультифруктовий смак поєднаний із комплексом кофеїну, таурину та життєво важливих вітамінів.',
    legend:
      'Яскравий сплеск сонця в кожній краплі. Натуральна фруктова соковитість робить смак мʼяким і глибоким, а енергетична формула заряджає на цілий день.',
    specs: {
      volume: '250 / 500 мл',
      caffeine: '32 мг / 100 мл',
      taurine: 'Таурин + L-карнітин',
      vitamins: 'B3, B5, B6, B9',
      calories: '45 ккал / 100 мл',
    },
    theme: {
      accentColor: '#FF9216',
      secondaryColor: '#EC0A16',
      glowColor: 'rgba(255, 146, 22, 0.44)',
      bgGradient: makeGradient('#FF9216', '#EC0A16'),
      rimLightPrimary: '#FF9216',
      rimLightSecondary: '#EC0A16',
      particleColors: ['#FF9216', '#EC0A16', '#FBBF24'],
    },
    labelStyle: {
      baseTopColor: '#7C2D12',
      baseBottomColor: '#9A3412',
      stripeColor: '#FF9216',
      accentTextColor: '#FFFFFF',
      brandTitle: 'NON STOP',
      flavorTitle: 'SPLASH',
      subBadge: 'JUICE SERIES • 500 ML',
      pattern: 'original',
    },
    assets: {
      modelPath: withBase('models/non-stop-stalker.glb'),
      labelTexturePath: withBase('textures/non-stop-splash-baseColor.png'),
      metallicRoughnessPath: withBase('textures/non-stop-splash-metallicRoughness.png'),
      metalness: 1.0,
      roughness: 1.0,
      credit: '3D Model: Alex_Bond (CC BY 4.0) • Splash Juice Texture',
    },
  },
  {
    id: 'non-stop-spark-zero',
    brand: 'NON STOP',
    name: 'Spark ZERO SUGAR',
    shortName: 'SPARK ZERO',
    emblem: 'spark',
    edition: 'БЕЗ ЦУКРУ',
    isAvailable: true,
    slogan: 'АНАНАС ІЗ ХАРАКТЕРОМ. НУЛЬ ЦУКРУ.',
    tasteProfile: 'Соковитий ананас із характером • Іскриста динаміка • Без додавання цукру',
    description:
      'Дієтичний формат без додавання цукру з яскравим тропічним профілем. Динамічний ананасовий смак, кофеїн, таурин, L-карнітин та вітаміни групи B в банці 0.5 л.',
    legend:
      'Золота іскра тропіків без зайвих калорій. Spark Zero Sugar створений для тих, хто хоче яскравий фруктовий характер і чистий заряд бадьорості.',
    specs: {
      volume: '500 мл',
      caffeine: '32 мг / 100 мл',
      taurine: 'Таурин + L-карнітин',
      vitamins: 'B3, B5, B6, B9',
      calories: '5 ккал / 100 мл (Без цукру)',
    },
    theme: {
      accentColor: '#E8BA1A',
      secondaryColor: '#F8E044',
      glowColor: 'rgba(232, 186, 26, 0.42)',
      bgGradient: makeGradient('#E8BA1A', '#B45309'),
      rimLightPrimary: '#F8E044',
      rimLightSecondary: '#E8BA1A',
      particleColors: ['#E8BA1A', '#F8E044', '#FAE98A'],
    },
    labelStyle: {
      baseTopColor: '#451A03',
      baseBottomColor: '#78350F',
      stripeColor: '#E8BA1A',
      accentTextColor: '#FFFFFF',
      brandTitle: 'NON STOP',
      flavorTitle: 'SPARK ZERO',
      subBadge: 'ZERO SUGAR • 500 ML',
      pattern: 'original',
    },
    assets: {
      modelPath: withBase('models/non-stop-stalker.glb'),
      labelTexturePath: withBase('textures/non-stop-spark-baseColor.png'),
      metallicRoughnessPath: withBase('textures/non-stop-spark-metallicRoughness.png'),
      metalness: 1.0,
      roughness: 1.0,
      credit: '3D Model: Alex_Bond (CC BY 4.0) • Spark Zero Texture',
    },
  },
  {
    id: 'non-stop-stalker-red',
    brand: 'NON STOP',
    name: 'S.T.A.L.K.E.R. RED',
    shortName: 'STALKER RED',
    emblem: 'stalkerRed',
    edition: 'LIMITED EDITION',
    isAvailable: true,
    slogan: 'ЕКСКЛЮЗИВНЕ СМАКОВЕ РІШЕННЯ, НАРОДЖЕНЕ В СЕРЦІ ЗОНИ.',
    tasteProfile: 'Стигла вишня • Ароматний ром • Легкий ананасовий післясмак',
    description:
      'Лімітований випуск S.T.A.L.K.E.R. 2: Heart of Chornobyl із насиченим смаком стиглої вишні й ароматного рому, доповнений легким ананасовим післясмаком, L-карнітин L-тартратом та вітамінами B3, B5, B6, B9.',
    legend:
      'Твій заряд для бездоганного результату. Коли багряний світанок накриває радіолокаційні вишки, S.T.A.L.K.E.R. RED дарує вибухову силу та витримку у найглибших рейдах.',
    specs: {
      volume: '250 / 500 мл',
      caffeine: 'Посилений комплекс',
      taurine: 'L-карнітин L-тартрат',
      vitamins: 'B3, B5, B6, B9',
      calories: 'Лімітована серія',
    },
    theme: {
      accentColor: '#D93B3B',
      secondaryColor: '#991B1B',
      glowColor: 'rgba(217, 59, 59, 0.44)',
      bgGradient: makeGradient('#D93B3B', '#7F1D1D'),
      rimLightPrimary: '#F43F5E',
      rimLightSecondary: '#CBD5E1',
      particleColors: ['#EF4444', '#FCA5A5', '#991B1B'],
    },
    labelStyle: {
      baseTopColor: '#18181B',
      baseBottomColor: '#27272A',
      stripeColor: '#D93B3B',
      accentTextColor: '#FFFFFF',
      brandTitle: 'NON STOP',
      flavorTitle: 'S.T.A.L.K.E.R. RED',
      subBadge: 'LIMITED EDITION • 0.25 / 0.5 L',
      pattern: 'stalker',
    },
    assets: {
      modelPath: withBase('models/non-stop-stalker.glb'),
      labelTexturePath: withBase('textures/non-stop-stalker-red-baseColor.png'),
      metallicRoughnessPath: withBase('textures/non-stop-stalker-red-metallicRoughness.png'),
      metalness: 1.0,
      roughness: 1.0,
      credit: '3D Model: Alex_Bond (CC BY 4.0) • Stalker Red',
    },
  },
  {
    id: 'non-stop-shot-original',
    brand: 'NON STOP',
    name: 'ENERGY SHOT Original',
    shortName: 'SHOT ORIG',
    emblem: 'shotOriginal',
    edition: 'SHOT x2 • 60 ML',
    isAvailable: true,
    slogan: 'КОНЦЕНТРОВАНА ЕНЕРГІЯ x2.',
    tasteProfile: 'Фірмовий ягідно-травʼяний смак із кислинкою • Концентрований формат',
    description:
      'Аналог двох звичайних банок енергетику у компактній пляшці 60 мл. Містить 150 мг кофеїну, вітаміни та амінокислоти з класичним фірмовим смаком NON STOP.',
    legend:
      'Подвійна концентрація легендарного смаку, що легко вміститься в кишеню. Один ковток — і ти готовий до миттєвого ривка.',
    specs: {
      volume: '60 мл (шот)',
      caffeine: '150 мг / шот',
      taurine: 'Таурин + екстракт гінкго + L-карнітин',
      vitamins: 'B3, B5, B6, B9',
      calories: '29 ккал / шот (x2)',
    },
    theme: {
      accentColor: '#00B8E6',
      secondaryColor: '#E61E32',
      glowColor: 'rgba(0, 184, 230, 0.44)',
      bgGradient: makeGradient('#00B8E6', '#0E7490'),
      rimLightPrimary: '#00B8E6',
      rimLightSecondary: '#E61E32',
      particleColors: ['#00B8E6', '#A5F3FC', '#E61E32'],
    },
    labelStyle: {
      baseTopColor: '#083344',
      baseBottomColor: '#164E63',
      stripeColor: '#00B8E6',
      accentTextColor: '#FFFFFF',
      brandTitle: 'NON STOP',
      flavorTitle: 'SHOT ORIGINAL',
      subBadge: 'КОНЦЕНТРОВАНА ЕНЕРГІЯ x2 • 60 ML',
      pattern: 'original',
    },
    assets: {
      modelPath: withBase('models/non-stop-shot-original.glb'),
      metalness: 0.28,
      roughness: 0.22,
      credit: '3D Shot Bottle • Original Label',
    },
  },
  {
    id: 'non-stop-shot-orange-vibe',
    brand: 'NON STOP',
    name: 'ENERGY SHOT Orange Vibe',
    shortName: 'SHOT ORANGE',
    emblem: 'shotOrange',
    edition: 'SHOT x2 • 60 ML',
    isAvailable: true,
    slogan: 'КОНЦЕНТРОВАНА ЕНЕРГІЯ x2 • ЗІГРІВАЮЧИЙ ІМПУЛЬС.',
    tasteProfile: 'Цитрусові ноти • Духмяні трави • Зігріваючі спеції',
    description:
      'Компактний енергетичний шот 60 мл зі 150 мг кофеїну, вітамінами та активними речовинами. Яскраве поєднання цитрусових нот, духмяних трав і зігріваючих спецій.',
    legend:
      'Коли холодно або сили на межі, Orange Vibe прогріває пряним цитрусовим зарядом і дає концентрацію одразу за дві звичайні банки.',
    specs: {
      volume: '60 мл (шот)',
      caffeine: '150 мг / шот',
      taurine: 'Таурин + екстракт гінкго + L-карнітин',
      vitamins: 'B3, B5, B6, B9',
      calories: '29 ккал / шот (x2)',
    },
    theme: {
      accentColor: '#FF9014',
      secondaryColor: '#F24916',
      glowColor: 'rgba(255, 144, 20, 0.44)',
      bgGradient: makeGradient('#FF9014', '#C2410C'),
      rimLightPrimary: '#FF9014',
      rimLightSecondary: '#F24916',
      particleColors: ['#FF9014', '#FED7AA', '#F24916'],
    },
    labelStyle: {
      baseTopColor: '#431407',
      baseBottomColor: '#7C2D12',
      stripeColor: '#FF9014',
      accentTextColor: '#FFFFFF',
      brandTitle: 'NON STOP',
      flavorTitle: 'SHOT ORANGE VIBE',
      subBadge: 'КОНЦЕНТРОВАНА ЕНЕРГІЯ x2 • 60 ML',
      pattern: 'original',
    },
    assets: {
      modelPath: withBase('models/non-stop-shot-orange-vibe.glb'),
      metalness: 0.28,
      roughness: 0.22,
      credit: '3D Shot Bottle • Orange Vibe Label',
    },
  },
  {
    id: 'non-stop-shot-tropic',
    brand: 'NON STOP',
    name: 'ENERGY SHOT Tropic',
    shortName: 'SHOT TROPIC',
    emblem: 'shotTropic',
    edition: 'SHOT x2 • 60 ML',
    isAvailable: true,
    slogan: 'МАКСИМУМ ЕНЕРГІЇ, ЯКА ЛЕГКО ВМІСТИТЬСЯ В КИШЕНЮ.',
    tasteProfile: 'Інтенсивна тропічна енергія • Насичений екзотичний смак',
    description:
      'Інтенсивна порція тропічної енергії у форматі 60 мл. Містить 150 мг кофеїну, амінокислоти та поживні речовини — аналог двох звичайних банок енергетику.',
    legend:
      'Кишеньковий тропічний реактор. Максимум екзотики й подвійна концентрація драйву завжди під рукою.',
    specs: {
      volume: '60 мл (шот)',
      caffeine: '150 мг / шот',
      taurine: 'Таурин + екстракт гінкго + L-карнітин',
      vitamins: 'B3, B5, B6, B9',
      calories: '29 ккал / шот (x2)',
    },
    theme: {
      accentColor: '#FFD133',
      secondaryColor: '#66C838',
      glowColor: 'rgba(255, 209, 51, 0.44)',
      bgGradient: makeGradient('#FFD133', '#3F6212'),
      rimLightPrimary: '#FFD133',
      rimLightSecondary: '#66C838',
      particleColors: ['#FFD133', '#66C838', '#FACC15'],
    },
    labelStyle: {
      baseTopColor: '#1A2E05',
      baseBottomColor: '#365314',
      stripeColor: '#FFD133',
      accentTextColor: '#FFFFFF',
      brandTitle: 'NON STOP',
      flavorTitle: 'SHOT TROPIC',
      subBadge: 'КОНЦЕНТРОВАНА ЕНЕРГІЯ x2 • 60 ML',
      pattern: 'jungle',
    },
    assets: {
      modelPath: withBase('models/non-stop-shot-tropic.glb'),
      metalness: 0.28,
      roughness: 0.22,
      credit: '3D Shot Bottle • Tropic Label',
    },
  },
];

export const DEFAULT_DRINK_ID = DRINKS[0].id;
