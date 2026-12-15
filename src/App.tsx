import React, { useState, useEffect } from 'react';
import {
  Wine,
  Sparkles,
  Users,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Send,
  Clock,
  ShieldCheck,
  ArrowRight,
  Menu,
  X,
  PhoneCall,
  Star,
  CheckSquare,
  FileText,
  Printer,
  MapPin,
  Minus,
  Plus,
  Building2,
  Utensils,
  Home
} from 'lucide-react';

// --- Contact Constants ---
const CONTACT_TELEGRAM_HANDLE = '@kulikovaevm';
const CONTACT_TELEGRAM_URL = 'https://t.me/kulikovaevm';
const CONTACT_PHONE_DISPLAY = '+7 930 815 42 30';
const CONTACT_PHONE_HREF = 'tel:+79308154230';
const CONTACT_MAX_URL = 'https://max.ru/';

// --- Asset Constants ---
const LOGO_GLASSES_SRC = '/src/assets/images/logo_two_wine_glasses_1795615021848.jpg';
const HERO_IMAGE_SRC = '/src/assets/images/hero_candid_slavic_gathering_1795618221935.jpg';

const CARD_WINE_CASINO_SRC = '/src/assets/images/card_slavic_casino_1795618217600.jpg';
const CARD_WINE_TASTING_SRC = '/src/assets/images/hero_candid_wine_gathering_1795613860686.jpg';
const CARD_BLIND_TASTING_SRC = '/src/assets/images/candid_blind_tasting_1795613860333.jpg';
const CARD_CEREMONY_SOMMELIER_SRC = '/src/assets/images/card_slavic_sommelier_1795618224355.jpg';

// --- Programs Catalog (Exact 4 Programs & Pricing) ---
export type ProgramId = 'wine-casino' | 'wine-tasting' | 'blind-tasting' | 'wine-ceremony';

export interface ProgramItem {
  id: ProgramId;
  name: string;
  pricePerGuest: number;
  tag: string;
  image: string;
  seoSubtitle: string;
  description: string;
  highlights: string[];
  duration: string;
  guestsHint: string;
}

const PROGRAMS: ProgramItem[] = [
  {
    id: 'wine-casino',
    name: 'Винное казино',
    pricePerGuest: 3000,
    tag: 'Хит мероприятий',
    image: CARD_WINE_CASINO_SRC,
    seoSubtitle: 'Винное казино в Крыму: Симферополь, Ялта, Севастополь',
    description:
      'Азартная игра на фирменном сукне со ставками на сорт винограда, страну, крепость и год урожая. Идеальные развлечения на корпоратив для взрослых 18+ в Крыму, новогодний вечер или необычный день рождения.',
    highlights: [
      'Бутылки скрыты в непрозрачных чехлах — правила объясняются за 3 минуты',
      'Фирменное игровое сукно, фишки, карточки ставок и харизматичный сомелье-крупье',
      'Увлекает и новичков, и ценителей вина — динамичный финал с награждением победителя'
    ],
    duration: '1,5–2 часа',
    guestsHint: 'от 6 до 40+ гостей'
  },
  {
    id: 'wine-tasting',
    name: 'Винная дегустация',
    pricePerGuest: 2500,
    tag: 'Авторский сет',
    image: CARD_WINE_TASTING_SRC,
    seoSubtitle: 'Выездная дегустация вин: Крым, Ялта, Симферополь, Севастополь',
    description:
      'Выездная дегустация вин на вашей площадке с подобранной винной картой, правильной подачей и живыми историями о винодельнях. Формат для тёплого камерного вечера, делового ужина или праздника в кругу близких.',
    highlights: [
      'Авторская подборка вин под вкус компании и меню вашего вечера',
      'Профессиональные бокалы, температура подачи и рекомендации по гастропарам',
      'Лёгкая, живая беседа с сомелье без снобизма и сложных терминов'
    ],
    duration: '1,5–2 часа',
    guestsHint: 'от 4 до 35 гостей'
  },
  {
    id: 'blind-tasting',
    name: 'Слепая дегустация',
    pricePerGuest: 2500,
    tag: 'Классика сомелье',
    image: CARD_BLIND_TASTING_SRC,
    seoSubtitle: 'Слепая дегустация вин на мероприятие',
    description:
      'Слепая дегустация вин на мероприятие для тех, кто хочет открыть свои рецепторы без подсказок этикетки. Гости исследуют цвет, аромат и послевкусие, сравнивая стили и терруары Старого и Нового Света.',
    highlights: [
      'Закрытая подача вин в чехлах и дегустационные листы для каждого участника',
      'Пошаговая техника органолептики: цвет, первый и второй нос, баланс вкуса',
      'Интеллигентный соревновательный элемент для корпоратива, юбилея или встречи друзей'
    ],
    duration: '1,5–2 часа',
    guestsHint: 'от 6 до 30 гостей'
  },
  {
    id: 'wine-ceremony',
    name: 'Винная церемония / Выездной сомелье',
    pricePerGuest: 2500,
    tag: 'Торжественный формат',
    image: CARD_CEREMONY_SOMMELIER_SRC,
    seoSubtitle: 'Винная церемония на праздник, свадьбу, девичник или юбилей',
    description:
      'Винная церемония на праздник, свадьбу, девичник или юбилей и работа выездного сомелье на корпоратив, день рождения или фуршет. Эстетичная подача, welcome-зона и персональное сопровождение гостей.',
    highlights: [
      'Выездной сомелье на корпоратив, день рождения, свадьбу, девичник или юбилей',
      'Красивое открытие вин, сопровождение welcome-зоны и подбор сочетаний к блюдам',
      'Безупречный сервис, эстетика бокалов и лёгкое общение с каждым гостем'
    ],
    duration: '1,5–3 часа',
    guestsHint: 'любой формат события'
  }
];

// --- FAQ Data (Synced 1:1 with FAQPage JSON-LD in index.html) ---
const FAQ_ITEMS = [
  {
    question: 'Нужно ли гостям разбираться в вине для винного казино или слепой дегустации?',
    answer:
      'Совсем нет! Винное казино и слепая дегустация вин на мероприятие созданы так, чтобы увлекать и новичков, и ценителей. Правила объясняются за 3 минуты, а ведущий-сомелье деликатно ведёт гостей с понятными подсказками и без сложных терминов.'
  },
  {
    question: 'Где проводится выездная дегустация вин и винное казино в Крыму?',
    answer:
      'Мы проводим выездную дегустацию вин и винное казино по всему Крыму: в Симферополе, Ялте, Севастополе и на Южном берегу Крыма. Программа легко организуется в ресторане, офисе, лофте, загородном доме, на вилле или на открытой террасе. Услуга «С выездом» оплачивается по договорённости в зависимости от локации.'
  },
  {
    question: 'Как проходит слепая дегустация вин на мероприятие и чем она отличается от винного казино?',
    answer:
      'На слепой дегустации вин бутылки скрыты в непрозрачных чехлах, и гости вместе с сомелье исследуют цвет, аромат и вкус, угадывая сорт винограда, регион и стиль вина в камерном темпе. В винном казино добавляется азарт игры на сукне: участники делают ставки фишками и соревнуются за звание лучшего дегустатора вечера.'
  },
  {
    question: 'Сколько стоит выездной сомелье на корпоратив, день рождения или праздник?',
    answer:
      'Стоимость зависит от выбранной программы и числа участников: «Винное казино» — 3 000 ₽ за гостя, «Винная дегустация», «Слепая дегустация» и «Винная церемония / Выездной сомелье» — 2 500 ₽ за гостя. Вы можете указать точное количество гостей в калькуляторе на сайте; выезд за пределы базовой локации оплачивается по договорённости.'
  },
  {
    question: 'Подходит ли винная церемония на праздник, свадьбу, девичник или юбилей?',
    answer:
      'Да, винная церемония на праздник, свадьбу, девичник или юбилей — один из самых красивых форматов для welcome-зоны и торжественного начала вечера. Выездной сомелье сопровождает подачу игристых и тихих вин, рассказывает истории напитков, подбирает гастрономические пары и создаёт элегантную атмосферу для гостей 18+.'
  },
  {
    question:
      'Можно ли заказать интерактив на новогодний корпоратив в ресторане или офисе и корпоратив на Новый год для компании?',
    answer:
      'Конечно! Мы проводим корпоратив на Новый год для компании и привозим всё необходимое для интерактива на новогодний корпоратив в ресторане или офисе: игровое сукно, фишки, слепые чехлы, профессиональные бокалы и продуманную винную карту. Это интеллигентные развлечения на корпоратив для взрослых 18+ в Крыму и деликатная организация праздников для взрослых, которые вовлекают и небольшую команду, и крупный коллектив.'
  },
  {
    question: 'Как организовать необычный день рождения в Крыму — в Ялте, Севастополе или Симферополе?',
    answer:
      'Чтобы провести необычный день рождения в Крыму, Ялте, Севастополе или Симферополе, достаточно выбрать любимый формат — винное казино, винную или слепую дегустацию либо работу выездного сомелье — и площадку. Организация праздников для взрослых строится вокруг вкусов именинника и ваших гостей.'
  },
  {
    question: 'Сколько длится программа и как забронировать дату?',
    answer:
      'Стандартная программа длится от 1,5 до 2 часов и гибко встраивается в тайминг банкета, фуршета или корпоратива. Для бронирования выберите программу и число гостей в калькуляторе, скопируйте готовый запрос и отправьте его в Telegram @kulikovaevm, в MAX или по телефону +7 930 815 42 30.'
  }
];

const LOCATION_OPTIONS = [
  'Крым, Симферополь, Севастополь, Ялта',
  'Симферополь',
  'Ялта',
  'Севастополь',
  'Южный берег Крыма (ЮБК)'
] as const;

// --- Booking Message Types & Helpers ---
type EventDraft = {
  programId: ProgramId;
  occasion: string;
  guests: number;
  withTravel: boolean;
  date: string;
  location: string;
};

const STORAGE_KEY = 'evgenika_calc_draft_v5';

const DEFAULT_DRAFT: EventDraft = {
  programId: 'wine-casino',
  occasion: 'Корпоратив / Тимбилдинг',
  guests: 10,
  withTravel: true,
  date: '',
  location: 'Крым, Симферополь, Севастополь, Ялта'
};

function getProgramById(programId: ProgramId): ProgramItem {
  return PROGRAMS.find((p) => p.id === programId) || PROGRAMS[0];
}

function formatRub(amount: number): string {
  return `${amount.toLocaleString('ru-RU')} ₽`;
}

function loadSavedDraft(): EventDraft {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DRAFT;
    const parsed = JSON.parse(raw);
    const validProgramIds: ProgramId[] = ['wine-casino', 'wine-tasting', 'blind-tasting', 'wine-ceremony'];
    const programId: ProgramId = validProgramIds.includes(parsed.programId)
      ? parsed.programId
      : DEFAULT_DRAFT.programId;
    const parsedGuests = Number(parsed.guests);
    const guests =
      Number.isFinite(parsedGuests) && parsedGuests >= 1 ? Math.min(300, Math.round(parsedGuests)) : DEFAULT_DRAFT.guests;

    return {
      programId,
      occasion: typeof parsed.occasion === 'string' && parsed.occasion ? parsed.occasion : DEFAULT_DRAFT.occasion,
      guests,
      withTravel: typeof parsed.withTravel === 'boolean' ? parsed.withTravel : DEFAULT_DRAFT.withTravel,
      date: typeof parsed.date === 'string' ? parsed.date : '',
      location:
        typeof parsed.location === 'string' && parsed.location.trim()
          ? parsed.location
          : DEFAULT_DRAFT.location
    };
  } catch {
    return DEFAULT_DRAFT;
  }
}

export function buildBookingMessage(draft: EventDraft): string {
  const program = getProgramById(draft.programId);
  const safeGuests = Math.max(1, draft.guests || 1);
  const estimatedTotal = safeGuests * program.pricePerGuest;
  const cleanDate = draft.date ? draft.date : 'уточняется';
  const cleanLocation = draft.location.trim() ? draft.location.trim() : DEFAULT_DRAFT.location;
  const travelLine = draft.withTravel
    ? 'С выездом (Выезд оплачивается по договорённости)'
    : 'Без выезда / уточнить площадку';

  return [
    'Здравствуйте! Хочу забронировать вечер в Evgenika Club:',
    `• Программа: ${program.name} (${formatRub(program.pricePerGuest)} / гость)`,
    `• Повод: ${draft.occasion}`,
    `• Количество гостей: ${safeGuests}`,
    `• Предварительная стоимость программы: ${formatRub(estimatedTotal)}`,
    `• Логистика: ${travelLine}`,
    `• Желаемая дата: ${cleanDate}`,
    `• Город / Локация: ${cleanLocation}`,
    '',
    'Жду подтверждения даты и подробности!'
  ].join('\n');
}

export default function App() {
  const [draft, setDraft] = useState<EventDraft>(loadSavedDraft);
  const [proposalModalOpen, setProposalModalOpen] = useState(false);
  const [ageVerified, setAgeVerified] = useState<boolean>(() => {
    try {
      return localStorage.getItem('eugenica_age_verified_v1') === 'true';
    } catch {
      return false;
    }
  });
  const [under18Blocked, setUnder18Blocked] = useState(false);

  // Persist calculator draft to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // ignore storage errors
    }
  }, [draft]);

  // Support legacy #/formats link gracefully by scrolling to programs section
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash.startsWith('#/formats')) {
        document.getElementById('programs-section')?.scrollIntoView({ behavior: 'smooth' });
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleVerifyAge = () => {
    try {
      localStorage.setItem('eugenica_age_verified_v1', 'true');
    } catch {
      // ignore
    }
    setAgeVerified(true);
    setUnder18Blocked(false);
  };

  const handleSelectProgram = (programId: ProgramId) => {
    setDraft((prev) => ({ ...prev, programId }));
    document.getElementById('calculator-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col wine-club-canvas text-[#1E1B18] antialiased selection:bg-[#6B1D2F] selection:text-[#FAF6F0]">
      {!ageVerified && (
        <AgeVerificationModal onVerify={handleVerifyAge} onUnder18={() => setUnder18Blocked(true)} />
      )}
      {under18Blocked && <Under18Modal onBack={() => setUnder18Blocked(false)} />}

      <StickyHeader
        onScrollTo={scrollToSection}
        onOpenProposal={() => setProposalModalOpen(true)}
      />

      <main className="flex-grow">
        <div className="flex flex-col gap-20 pb-24">
          {/* 1. Hero Section */}
          <section
            id="top"
            className="relative px-4 sm:px-8 pt-10 sm:pt-16 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B8925A]/15 text-[#6B1D2F] text-xs font-semibold tracking-wide w-fit border border-[#B8925A]/30">
                <Sparkles className="w-3.5 h-3.5 text-[#B8925A]" />
                <span>Выездной винный клуб в Крыму • 18+</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1E1B18] leading-[1.15]">
                Винное казино, выездная дегустация вин и выездной сомелье в Крыму
              </h1>
              <p className="text-base sm:text-lg text-[#1E1B18]/85 max-w-2xl leading-relaxed font-normal">
                Проводим винное казино, слепую дегустацию вин и винные церемонии в Симферополе, Ялте, Севастополе и по всему Крыму. Разбираться в вине не нужно — всё проходит легко, азартно и со вкусом в ресторане, офисе или на вашей площадке.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => scrollToSection('calculator-section')}
                  className="px-7 py-3.5 rounded-full bg-[#6B1D2F] text-[#FAF6F0] text-sm font-semibold hover:bg-[#4A1220] transition-all shadow-md hover:shadow-lg flex items-center gap-2 group"
                >
                  <span>Рассчитать стоимость вечера</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => scrollToSection('programs-section')}
                  className="px-7 py-3.5 rounded-full border border-[#6B1D2F]/30 text-[#6B1D2F] text-sm font-semibold hover:bg-[#6B1D2F]/8 transition-all bg-[#F3ECE1]"
                >
                  Смотреть 4 программы
                </button>
              </div>
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#6B1D2F]/15 text-xs sm:text-sm text-[#1E1B18]/75">
                <div>
                  <span className="block font-serif text-xl sm:text-2xl font-bold text-[#6B1D2F]">от 2 500 ₽</span>
                  <span>За гостя под ключ</span>
                </div>
                <div>
                  <span className="block font-serif text-xl sm:text-2xl font-bold text-[#6B1D2F]">100+</span>
                  <span>Проведённых событий</span>
                </div>
                <div>
                  <span className="block font-serif text-xl sm:text-2xl font-bold text-[#6B1D2F]">1,5–2 ч</span>
                  <span>Длительность вечера</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#6B1D2F]/20 bg-[#F3ECE1] aspect-[4/3] group">
                <SafeImage
                  src={HERO_IMAGE_SRC}
                  alt="Винное казино и выездная дегустация вин в Крыму с Evgenika Club"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  title="Evgenika Club — Винное казино и дегустации в Крыму"
                  priority={true}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent flex items-end p-6 pointer-events-none">
                  <span className="text-[#FAF6F0] text-sm font-medium tracking-wide">
                    Симферополь • Ялта • Севастополь — выезд на любую площадку
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Four Core Programs Section */}
          <section id="programs-section" className="max-w-7xl mx-auto px-4 sm:px-8 w-full flex flex-col gap-12 scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <span className="text-xs uppercase tracking-widest text-[#B8925A] font-semibold">
                  Программы и цены
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E1B18] mt-2">
                  Винное казино, выездная и слепая дегустация вин, выездной сомелье
                </h2>
                <p className="text-sm sm:text-base text-[#1E1B18]/75 mt-2">
                  Четыре продуманных формата под любой повод: от азартного винного казино до торжественной винной церемонии. Прозрачная стоимость за гостя, выезд оплачивается по договорённости.
                </p>
              </div>
              <button
                onClick={() => scrollToSection('calculator-section')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#6B1D2F] hover:text-[#4A1220] transition-colors group shrink-0"
              >
                <span>Посчитать бюджет в калькуляторе</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PROGRAMS.map((program) => (
                <ProgramCard
                  key={program.id}
                  program={program}
                  isSelected={draft.programId === program.id}
                  onSelect={() => handleSelectProgram(program.id)}
                />
              ))}
            </div>
          </section>

          {/* 3. Occasions & Venues Strip in Merlot-Espresso (#221418) */}
          <section
            id="occasions-section"
            className="bg-[#221418] text-[#FAF6F0] py-16 sm:py-20 px-4 sm:px-8 border-y border-[#B8925A]/20 scroll-mt-20"
          >
            <div className="max-w-7xl mx-auto flex flex-col gap-12">
              <div className="text-center max-w-3xl mx-auto">
                <span className="text-xs uppercase tracking-widest text-[#D4B07A] font-semibold">
                  Организация праздников для взрослых • 18+
                </span>
                <h2 className="font-serif text-2xl sm:text-4xl font-bold mt-2 text-[#FAF6F0]">
                  Развлечения на корпоратив для взрослых 18+ в Крыму, корпоратив на Новый год для компании и необычный день рождения
                </h2>
                <p className="text-sm sm:text-base text-[#FAF6F0]/80 mt-3 leading-relaxed">
                  Деликатная организация праздников для взрослых: адаптируем винную карту, темп игры и сценарий под камерный ужин, свадьбу или большой корпоративный банкет.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <OccasionCard
                  title="Интерактив на новогодний корпоратив в ресторане или офисе"
                  desc="Проводим корпоратив на Новый год для компании: привезём игровое сукно, бокалы и подборку вин прямо в офис или банкетный зал. Яркие развлечения на корпоратив для взрослых 18+ в Крыму."
                  icon={<Users className="w-6 h-6 text-[#D4B07A]" />}
                />
                <OccasionCard
                  title="Необычный день рождения в Крыму: Ялта, Севастополь, Симферополь"
                  desc="Запоминающийся праздник с винным казино или слепой дегустацией. Выездной сомелье на день рождения подберёт вина по вкусу именинника."
                  icon={<Sparkles className="w-6 h-6 text-[#D4B07A]" />}
                />
                <OccasionCard
                  title="Винная церемония на праздник, свадьбу, девичник или юбилей"
                  desc="Элегантная welcome-зона, эффектная подача игристых и тихих вин и деликатное сопровождение гостей на свадьбе, девичнике или юбилее."
                  icon={<Wine className="w-6 h-6 text-[#D4B07A]" />}
                />
                <OccasionCard
                  title="Выездной сомелье на корпоратив и организация праздников для взрослых"
                  desc="Деловые встречи, клиентские вечера и частные дегустации для узкого круга. Интеллигентный досуг, который сближает гостей с первых минут."
                  icon={<Star className="w-6 h-6 text-[#D4B07A]" />}
                />
              </div>

              {/* Venues & Geography Sub-block */}
              <div className="rounded-3xl bg-[#2C1A20] border border-[#B8925A]/30 p-6 sm:p-8 flex flex-col gap-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#B8925A]/20 pb-5">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#D4B07A] font-semibold">
                      География и площадки
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#FAF6F0] mt-1">
                      Выездная дегустация вин: Крым, Симферополь, Ялта, Севастополь
                    </h3>
                  </div>
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#D4B07A] bg-[#221418] px-4 py-2 rounded-full border border-[#B8925A]/30 w-fit">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>Выезд оплачивается по договорённости</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-[#FAF6F0]/80">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF6F0]/10 flex items-center justify-center shrink-0">
                      <Utensils className="w-5 h-5 text-[#D4B07A]" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-bold text-[#FAF6F0]">В ресторане или банкетном зале</h4>
                      <p className="mt-1 leading-relaxed">
                        Органично встраиваем винное казино или слепую дегустацию в программу банкета, новогоднего корпоратива или юбилея.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF6F0]/10 flex items-center justify-center shrink-0">
                      <Building2 className="w-5 h-5 text-[#D4B07A]" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-bold text-[#FAF6F0]">В офисе или переговорной</h4>
                      <p className="mt-1 leading-relaxed">
                        Превращаем офисное пространство в уютный дегустационный зал — привозим бокалы, реквизит и берём логистику на себя.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF6F0]/10 flex items-center justify-center shrink-0">
                      <Home className="w-5 h-5 text-[#D4B07A]" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-bold text-[#FAF6F0]">На вилле, в лофте или за городом</h4>
                      <p className="mt-1 leading-relaxed">
                        Выезжаем в Ялту, Севастополь, Симферополь и на ЮБК для камерных праздников, свадебных ужинов и дней рождения.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Interactive Event Cost & Brief Calculator */}
          <section id="calculator-section" className="max-w-5xl mx-auto px-4 sm:px-8 w-full scroll-mt-24">
            <CalculatorWidget
              draft={draft}
              onChangeDraft={setDraft}
              onOpenProposal={() => setProposalModalOpen(true)}
            />
          </section>

          {/* 5. What Is Included */}
          <ProgramIncludedSection />

          {/* 6. Expanded SEO FAQ Section (Synced with FAQPage JSON-LD) */}
          <FaqSection />
        </div>
      </main>

      <Footer onScrollTo={scrollToSection} />

      {proposalModalOpen && (
        <ProposalModal draft={draft} onClose={() => setProposalModalOpen(false)} />
      )}
    </div>
  );
}

// --- Age Verification Modals ---
function AgeVerificationModal({ onVerify, onUnder18 }: { onVerify: () => void; onUnder18: () => void }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-[#FAF6F0] rounded-3xl border-2 border-[#B8925A]/40 max-w-md w-full p-8 shadow-2xl flex flex-col gap-6 text-center relative overflow-hidden">
        <div className="w-16 h-16 rounded-full bg-[#6B1D2F]/10 border border-[#6B1D2F]/20 flex items-center justify-center mx-auto text-[#6B1D2F]">
          <Wine className="w-8 h-8" />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-[#B8925A] font-bold">Контроль возраста 18+</span>
          <p className="font-serif text-2xl sm:text-3xl font-bold text-[#1E1B18]">Вам уже исполнилось 18 лет?</p>
          <p className="text-xs sm:text-sm text-[#1E1B18]/75 leading-relaxed mt-1">
            Материалы сайта содержат информацию о дегустациях, винных играх и мероприятиях для совершеннолетних. Дистанционная продажа алкоголя не ведётся.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={onVerify}
            className="flex-1 py-3.5 px-6 rounded-xl bg-[#6B1D2F] text-[#FAF6F0] text-sm font-semibold hover:bg-[#4A1220] transition-all shadow-md active:scale-95"
          >
            Да, мне есть 18 лет
          </button>
          <button
            onClick={onUnder18}
            className="flex-1 py-3.5 px-6 rounded-xl border border-[#6B1D2F]/30 text-[#6B1D2F] text-sm font-semibold hover:bg-[#6B1D2F]/5 transition-colors bg-[#F3ECE1]"
          >
            Мне меньше 18 лет
          </button>
        </div>
      </div>
    </div>
  );
}

function Under18Modal({ onBack }: { onBack: () => void }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-[#FAF6F0] rounded-3xl border border-[#6B1D2F]/30 max-w-md w-full p-8 shadow-2xl flex flex-col gap-6 text-center">
        <div className="w-14 h-14 rounded-full bg-[#6B1D2F]/10 flex items-center justify-center mx-auto text-[#6B1D2F]">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <p className="font-serif text-2xl font-bold text-[#1E1B18]">Доступ ограничен</p>
        <p className="text-sm text-[#1E1B18]/80 leading-relaxed">
          В соответствии с законодательством РФ, материалы данного сайта предназначены исключительно для лиц старше 18 лет.
        </p>
        <button
          onClick={onBack}
          className="py-3 px-6 rounded-xl bg-[#6B1D2F] text-[#FAF6F0] text-sm font-semibold hover:bg-[#4A1220] transition-colors"
        >
          Вернуться и подтвердить возраст
        </button>
      </div>
    </div>
  );
}

// --- Image with Soft Parchment Fallback ---
function SafeImage({
  src,
  alt,
  className,
  title,
  priority = false
}: {
  src: string;
  alt: string;
  className?: string;
  title: string;
  priority?: boolean;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full bg-[#F3ECE1] border-2 border-[#6B1D2F]/30 flex flex-col items-center justify-center p-6 text-center ${className || ''}`}
      >
        <div className="w-12 h-12 rounded-full bg-[#6B1D2F]/10 flex items-center justify-center mb-3">
          <Wine className="w-6 h-6 text-[#6B1D2F]" />
        </div>
        <span className="font-serif text-sm font-bold text-[#6B1D2F]">{title}</span>
        <span className="text-xs text-[#B8925A] mt-1 font-medium">Evgenika Club</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`w-full h-full object-cover ${className || ''}`}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      width={priority ? 1200 : 600}
      height={priority ? 900 : 450}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
    />
  );
}

// --- Sticky Header ---
function StickyHeader({
  onScrollTo,
  onOpenProposal
}: {
  onScrollTo: (id: string) => void;
  onOpenProposal: () => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onScrollTo(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#6B1D2F]/15 px-4 sm:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <button
          onClick={() => handleNavClick('top')}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <div className="w-11 h-11 rounded-full overflow-hidden border border-[#B8925A]/40 shrink-0 bg-[#F3ECE1] p-0.5 flex items-center justify-center shadow-sm">
            <SafeImage
              src={LOGO_GLASSES_SRC}
              alt="Логотип Evgenika Club — два бокала вина"
              className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform"
              title="Evgenika Club"
              priority={true}
            />
          </div>
          <div>
            <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#6B1D2F] group-hover:opacity-90 transition-opacity block leading-tight">
              Evgenika Club
            </span>
            <span className="block text-[10px] sm:text-[11px] tracking-wider uppercase text-[#B8925A] font-medium leading-none mt-0.5">
              Винное казино и дегустации • Крым
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#1E1B18]">
          <button
            onClick={() => handleNavClick('programs-section')}
            className="hover:text-[#6B1D2F] transition-colors py-1"
          >
            Программы и цены
          </button>
          <button
            onClick={() => handleNavClick('occasions-section')}
            className="hover:text-[#6B1D2F] transition-colors py-1"
          >
            Поводы и площадки
          </button>
          <button
            onClick={() => handleNavClick('calculator-section')}
            className="hover:text-[#6B1D2F] transition-colors py-1"
          >
            Калькулятор
          </button>
          <button
            onClick={() => handleNavClick('faq')}
            className="hover:text-[#6B1D2F] transition-colors py-1"
          >
            Вопросы и ответы
          </button>
        </nav>

        {/* CTA Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenProposal}
            className="px-4 py-2.5 rounded-full border border-[#6B1D2F]/30 text-[#6B1D2F] text-xs sm:text-sm font-semibold hover:bg-[#6B1D2F]/8 transition-all flex items-center gap-1.5 whitespace-nowrap bg-[#F3ECE1]"
          >
            <FileText className="w-4 h-4" />
            <span>Коммерческое КП</span>
          </button>
          <button
            onClick={() => handleNavClick('calculator-section')}
            className="px-5 py-2.5 rounded-full bg-[#6B1D2F] text-[#FAF6F0] text-xs sm:text-sm font-semibold hover:bg-[#4A1220] transition-all shadow-sm hover:shadow active:scale-95 whitespace-nowrap"
          >
            Рассчитать вечер
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#6B1D2F] focus:outline-none"
          aria-label="Меню"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#FAF6F0] border-b border-[#6B1D2F]/15 px-6 py-6 shadow-lg flex flex-col gap-4 animate-fadeIn">
          <button
            onClick={() => handleNavClick('programs-section')}
            className="text-left text-base font-medium py-1.5 text-[#1E1B18]"
          >
            Программы и цены
          </button>
          <button
            onClick={() => handleNavClick('occasions-section')}
            className="text-left text-base font-medium py-1.5 text-[#1E1B18]"
          >
            Поводы и площадки
          </button>
          <button
            onClick={() => handleNavClick('calculator-section')}
            className="text-left text-base font-medium py-1.5 text-[#1E1B18]"
          >
            Калькулятор вечера
          </button>
          <button
            onClick={() => handleNavClick('faq')}
            className="text-left text-base font-medium py-1.5 text-[#1E1B18]"
          >
            Вопросы и ответы
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenProposal();
            }}
            className="w-full py-3 rounded-full border border-[#6B1D2F]/30 text-[#6B1D2F] text-sm font-semibold text-center flex items-center justify-center gap-2 bg-[#F3ECE1]"
          >
            <FileText className="w-4 h-4" />
            <span>Коммерческое предложение (КП)</span>
          </button>
          <button
            onClick={() => handleNavClick('calculator-section')}
            className="w-full py-3 rounded-full bg-[#6B1D2F] text-[#FAF6F0] text-sm font-semibold text-center shadow-sm"
          >
            Рассчитать вечер
          </button>
        </div>
      )}
    </header>
  );
}

// --- Program Card ---
function ProgramCard({
  program,
  isSelected,
  onSelect
}: {
  program: ProgramItem;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <article
      className={`group rounded-2xl bg-[#F3ECE1] border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col ${
        isSelected ? 'border-[#6B1D2F] ring-1 ring-[#6B1D2F]/30' : 'border-[#6B1D2F]/15'
      }`}
    >
      <div className="aspect-[16/10] overflow-hidden relative">
        <SafeImage
          src={program.image}
          alt={`${program.name} — ${program.seoSubtitle}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          title={program.name}
        />
        <div className="absolute top-4 left-4 bg-[#6B1D2F] text-[#FAF6F0] text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
          {program.tag}
        </div>
        <div className="absolute bottom-4 right-4 bg-[#FAF6F0]/95 backdrop-blur-sm text-[#6B1D2F] border border-[#B8925A]/40 text-sm font-bold px-4 py-1.5 rounded-full shadow-md">
          {formatRub(program.pricePerGuest)} / гость
        </div>
      </div>

      <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between gap-5">
        <div className="flex flex-col gap-3">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#1E1B18] group-hover:text-[#6B1D2F] transition-colors">
              {program.name}
            </h3>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#B8925A] mt-1">
              {program.seoSubtitle}
            </p>
          </div>
          <p className="text-sm text-[#1E1B18]/80 leading-relaxed">{program.description}</p>
          <ul className="flex flex-col gap-2 pt-1">
            {program.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1E1B18]/85">
                <CheckCircle className="w-4 h-4 text-[#B8925A] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-[#6B1D2F]/15 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-xs text-[#1E1B18]/70">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#6B1D2F]" />
              {program.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#6B1D2F]" />
              {program.guestsHint}
            </span>
          </div>
          <button
            onClick={onSelect}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#6B1D2F] text-[#FAF6F0] text-xs font-semibold hover:bg-[#4A1220] transition-colors"
          >
            <span>Выбрать программу</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

function OccasionCard({ title, desc, icon }: { title: string; desc: string; icon: React.ReactNode }) {
  return (
    <div className="p-6 rounded-2xl bg-[#2C1A20] border border-[#B8925A]/30 flex flex-col gap-4 hover:border-[#B8925A]/60 transition-colors shadow-sm">
      <div className="w-12 h-12 rounded-xl bg-[#FAF6F0]/10 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#FAF6F0] leading-snug">{title}</h3>
      <p className="text-sm text-[#FAF6F0]/75 leading-relaxed">{desc}</p>
    </div>
  );
}

// --- Interactive Calculator Component ---
function CalculatorWidget({
  draft,
  onChangeDraft,
  onOpenProposal
}: {
  draft: EventDraft;
  onChangeDraft: React.Dispatch<React.SetStateAction<EventDraft>>;
  onOpenProposal: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [maxHint, setMaxHint] = useState(false);
  const [guestsInput, setGuestsInput] = useState<string>(String(draft.guests));

  useEffect(() => {
    setGuestsInput(String(draft.guests));
  }, [draft.guests]);

  const selectedProgram = getProgramById(draft.programId);
  const safeGuests = Math.max(1, draft.guests || 1);
  const estimatedTotal = safeGuests * selectedProgram.pricePerGuest;
  const summaryText = buildBookingMessage(draft);

  const handleCopy = () => {
    try {
      navigator.clipboard.writeText(summaryText);
    } catch {
      // ignore clipboard errors
    }
    setCopied(true);
    try {
      (window as unknown as { ym?: (...args: unknown[]) => void }).ym?.(114710250, 'reachGoal', 'LEAD_COPY');
    } catch {
      // ignore
    }
    setTimeout(() => setCopied(false), 2500);
  };

  const trackTelegram = () => {
    try {
      (window as unknown as { ym?: (...args: unknown[]) => void }).ym?.(114710250, 'reachGoal', 'LEAD_TELEGRAM');
    } catch {
      // ignore
    }
  };

  const handleMaxClick = () => {
    try {
      navigator.clipboard.writeText(summaryText);
    } catch {
      // ignore
    }
    setMaxHint(true);
    setTimeout(() => setMaxHint(false), 4000);
    try {
      (window as unknown as { ym?: (...args: unknown[]) => void }).ym?.(114710250, 'reachGoal', 'LEAD_MAX');
    } catch {
      // ignore
    }
  };

  const handleGuestsChange = (raw: string) => {
    setGuestsInput(raw);
    if (raw === '') {
      return;
    }
    const parsed = parseInt(raw, 10);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.max(1, Math.min(300, parsed));
      onChangeDraft((prev) => ({ ...prev, guests: clamped }));
    }
  };

  const handleGuestsBlur = () => {
    const parsed = parseInt(guestsInput, 10);
    const valid = !Number.isNaN(parsed) && parsed >= 1 ? Math.min(300, parsed) : 1;
    setGuestsInput(String(valid));
    onChangeDraft((prev) => ({ ...prev, guests: valid }));
  };

  const telegramUrl = `${CONTACT_TELEGRAM_URL}?text=${encodeURIComponent(summaryText)}`;

  return (
    <div className="bg-[#F3ECE1] rounded-3xl border border-[#6B1D2F]/20 p-6 sm:p-10 shadow-xl flex flex-col gap-8">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-widest text-[#B8925A] font-semibold">
          Калькулятор вечера
        </span>
        <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1E1B18] mt-2">
          Рассчитайте стоимость винного казино или выездной дегустации
        </h2>
        <p className="text-sm text-[#1E1B18]/75 mt-2">
          Выберите программу, локацию и точное число гостей — расчёт сохраняется автоматически, а готовый запрос можно сразу отправить в Telegram или MAX.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Program */}
        <div className="flex flex-col gap-2">
          <label htmlFor="calc-program" className="text-xs font-semibold uppercase tracking-wider text-[#6B1D2F]">
            1. Выберите программу
          </label>
          <select
            id="calc-program"
            value={draft.programId}
            onChange={(e) => onChangeDraft((prev) => ({ ...prev, programId: e.target.value as ProgramId }))}
            className="w-full px-4 py-3 rounded-xl border border-[#6B1D2F]/25 bg-[#ECE2D3] text-[#1E1B18] font-medium focus:outline-none focus:border-[#6B1D2F]"
          >
            {PROGRAMS.map((program) => (
              <option key={program.id} value={program.id}>
                {program.name} — {formatRub(program.pricePerGuest)} / гость
              </option>
            ))}
          </select>
        </div>

        {/* 2. Occasion */}
        <div className="flex flex-col gap-2">
          <label htmlFor="calc-occasion" className="text-xs font-semibold uppercase tracking-wider text-[#6B1D2F]">
            2. Повод мероприятия
          </label>
          <select
            id="calc-occasion"
            value={draft.occasion}
            onChange={(e) => onChangeDraft((prev) => ({ ...prev, occasion: e.target.value }))}
            className="w-full px-4 py-3 rounded-xl border border-[#6B1D2F]/25 bg-[#ECE2D3] text-[#1E1B18] font-medium focus:outline-none focus:border-[#6B1D2F]"
          >
            <option value="Корпоратив / Тимбилдинг">Корпоратив / Тимбилдинг (18+)</option>
            <option value="Новогодний корпоратив в ресторане или офисе">
              Корпоратив на Новый год для компании (ресторан / офис)
            </option>
            <option value="День рождения / Юбилей">Необычный день рождения / Юбилей</option>
            <option value="Свадьба / Девичник / Мальчишник">Свадьба / Девичник / Мальчишник</option>
            <option value="Камерный ужин / Частный праздник">Камерный ужин / Праздник для взрослых</option>
          </select>
        </div>

        {/* 3. Numeric Guests Input */}
        <div className="flex flex-col gap-2">
          <label htmlFor="calc-guests" className="text-xs font-semibold uppercase tracking-wider text-[#6B1D2F]">
            3. Количество гостей (укажите точное число)
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeDraft((prev) => ({ ...prev, guests: Math.max(1, (prev.guests || 1) - 1) }))}
              className="w-12 h-12 rounded-xl border border-[#6B1D2F]/25 bg-[#ECE2D3] text-[#6B1D2F] flex items-center justify-center hover:bg-[#6B1D2F]/10 transition-colors shrink-0"
              aria-label="Уменьшить количество гостей"
            >
              <Minus className="w-4 h-4" />
            </button>
            <input
              id="calc-guests"
              type="number"
              min={1}
              max={300}
              inputMode="numeric"
              value={guestsInput}
              onChange={(e) => handleGuestsChange(e.target.value)}
              onBlur={handleGuestsBlur}
              placeholder="Например, 12"
              className="w-full px-4 py-3 rounded-xl border border-[#6B1D2F]/25 bg-[#ECE2D3] text-[#1E1B18] font-semibold text-center focus:outline-none focus:border-[#6B1D2F]"
            />
            <button
              type="button"
              onClick={() => onChangeDraft((prev) => ({ ...prev, guests: Math.min(300, (prev.guests || 1) + 1) }))}
              className="w-12 h-12 rounded-xl border border-[#6B1D2F]/25 bg-[#ECE2D3] text-[#6B1D2F] flex items-center justify-center hover:bg-[#6B1D2F]/10 transition-colors shrink-0"
              aria-label="Увеличить количество гостей"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4 & 5. Date & City / Location */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="calc-date" className="text-xs font-semibold uppercase tracking-wider text-[#6B1D2F]">
              4. Желаемая дата
            </label>
            <input
              id="calc-date"
              type="date"
              value={draft.date}
              onChange={(e) => onChangeDraft((prev) => ({ ...prev, date: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-[#6B1D2F]/25 bg-[#ECE2D3] text-[#1E1B18] font-medium focus:outline-none focus:border-[#6B1D2F]"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="calc-location" className="text-xs font-semibold uppercase tracking-wider text-[#6B1D2F]">
              5. Локация
            </label>
            <select
              id="calc-location"
              value={
                LOCATION_OPTIONS.includes(draft.location as (typeof LOCATION_OPTIONS)[number])
                  ? draft.location
                  : LOCATION_OPTIONS[0]
              }
              onChange={(e) => onChangeDraft((prev) => ({ ...prev, location: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-[#6B1D2F]/25 bg-[#ECE2D3] text-[#1E1B18] font-medium focus:outline-none focus:border-[#6B1D2F]"
            >
              {LOCATION_OPTIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Travel Checkbox + Estimated Total */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        <label className="md:col-span-6 flex items-start gap-3.5 p-4 rounded-2xl bg-[#FAF6F0] border border-[#6B1D2F]/20 cursor-pointer hover:border-[#6B1D2F]/40 transition-colors">
          <input
            type="checkbox"
            checked={draft.withTravel}
            onChange={(e) => onChangeDraft((prev) => ({ ...prev, withTravel: e.target.checked }))}
            className="mt-1 w-5 h-5 rounded accent-[#6B1D2F] shrink-0"
          />
          <div className="flex flex-col">
            <span className="text-sm font-bold text-[#1E1B18]">С выездом</span>
            <span className="text-xs text-[#6B1D2F] font-medium mt-0.5">
              Выезд оплачивается по договорённости
            </span>
          </div>
        </label>

        <div className="md:col-span-6 p-4 rounded-2xl bg-[#221418] text-[#FAF6F0] border border-[#B8925A]/40 flex flex-col justify-center">
          <div className="flex items-baseline justify-between gap-2 flex-wrap">
            <span className="text-xs uppercase tracking-wider text-[#D4B07A] font-semibold">
              Предварительный расчёт
            </span>
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#FAF6F0]">
              {formatRub(estimatedTotal)}
            </span>
          </div>
          <p className="text-xs text-[#FAF6F0]/75 mt-1">
            {safeGuests} {safeGuests === 1 ? 'гость' : safeGuests < 5 ? 'гостя' : 'гостей'} ×{' '}
            {formatRub(selectedProgram.pricePerGuest)}
            {draft.withTravel ? ' • Выезд оплачивается по договорённости' : ''}
          </p>
        </div>
      </div>

      {/* Generated Preview & Actions */}
      <div className="rounded-2xl bg-[#FAF6F0] border border-[#6B1D2F]/15 p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-xs uppercase tracking-wider font-bold text-[#6B1D2F]">Готовый текст заявки</span>
          <button
            type="button"
            onClick={onOpenProposal}
            className="px-4 py-2 rounded-xl bg-[#6B1D2F]/10 text-[#6B1D2F] text-xs font-bold hover:bg-[#6B1D2F]/20 transition-all flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Открыть коммерческое предложение (КП)</span>
          </button>
        </div>
        <div className="bg-[#ECE2D3] rounded-xl p-4 border border-[#6B1D2F]/15 font-mono text-xs sm:text-sm text-[#1E1B18] whitespace-pre-wrap leading-relaxed">
          {summaryText}
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleCopy}
            className="px-6 py-3 rounded-xl bg-[#6B1D2F] text-[#FAF6F0] text-xs sm:text-sm font-semibold hover:bg-[#4A1220] transition-all flex items-center gap-2 shadow-sm"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Скопировано в буфер!' : 'Скопировать заявку'}</span>
          </button>
          <a
            href={telegramUrl}
            onClick={trackTelegram}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-[#0088cc] text-white text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Telegram ({CONTACT_TELEGRAM_HANDLE})</span>
          </a>
          <a
            href={CONTACT_MAX_URL}
            onClick={handleMaxClick}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-[#2C3E50] text-white text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>MAX: {CONTACT_PHONE_DISPLAY}</span>
          </a>
        </div>
        {maxHint && (
          <p className="text-xs text-[#6B1D2F] font-medium">
            Текст заявки скопирован — вставьте его в чат MAX по номеру {CONTACT_PHONE_DISPLAY}.
          </p>
        )}
      </div>
    </div>
  );
}

// --- Printable Commercial Proposal Modal (КП) ---
function ProposalModal({ draft, onClose }: { draft: EventDraft; onClose: () => void }) {
  const program = getProgramById(draft.programId);
  const safeGuests = Math.max(1, draft.guests || 1);
  const estimatedTotal = safeGuests * program.pricePerGuest;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="bg-[#FAF6F0] rounded-3xl border border-[#6B1D2F]/20 max-w-3xl w-full p-6 sm:p-10 shadow-2xl relative flex flex-col gap-8 my-8 print:m-0 print:shadow-none print:border-none print:w-full print:max-w-none">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#6B1D2F]/10 text-[#6B1D2F] hover:bg-[#6B1D2F]/25 transition-colors print:hidden"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Proposal Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 border-b border-[#6B1D2F]/20 pb-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#B8925A] shrink-0 bg-[#F3ECE1] p-0.5 shadow-sm flex items-center justify-center">
              <SafeImage
                src={LOGO_GLASSES_SRC}
                alt="Эмблема винного клуба Evgenika Club"
                className="w-full h-full object-cover rounded-full"
                title="Evgenika Club"
              />
            </div>
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#6B1D2F]">Evgenika Club</h2>
              <span className="text-xs uppercase tracking-widest text-[#B8925A] font-semibold">
                Коммерческое предложение
              </span>
            </div>
          </div>
          <div className="text-xs text-[#1E1B18]/75 sm:text-right">
            <p className="font-semibold text-[#1E1B18]">Винное казино и выездные дегустации в Крыму</p>
            <p>Дата формирования: {new Date().toLocaleDateString('ru-RU')}</p>
            <p className="mt-0.5 font-medium text-[#6B1D2F]">{CONTACT_PHONE_DISPLAY}</p>
          </div>
        </div>

        {/* Proposal Content */}
        <div className="flex flex-col gap-6">
          <div className="bg-[#F3ECE1] rounded-2xl p-6 border border-[#6B1D2F]/15 shadow-sm flex flex-col gap-4">
            <h3 className="font-serif text-lg font-bold text-[#1E1B18] border-b border-[#6B1D2F]/10 pb-2">
              Параметры вашего мероприятия
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-[#1E1B18]/60 block text-xs uppercase tracking-wider">Выбранная программа</span>
                <strong className="text-[#6B1D2F] text-base">
                  {program.name} ({formatRub(program.pricePerGuest)} / гость)
                </strong>
              </div>
              <div>
                <span className="text-[#1E1B18]/60 block text-xs uppercase tracking-wider">Повод события</span>
                <strong className="text-[#1E1B18]">{draft.occasion}</strong>
              </div>
              <div>
                <span className="text-[#1E1B18]/60 block text-xs uppercase tracking-wider">Количество гостей и расчёт</span>
                <strong className="text-[#1E1B18]">
                  {safeGuests} гостей • {formatRub(estimatedTotal)}
                </strong>
              </div>
              <div>
                <span className="text-[#1E1B18]/60 block text-xs uppercase tracking-wider">Дата, локация и выезд</span>
                <strong className="text-[#1E1B18]">
                  {draft.date ? draft.date : 'уточняется'} / {draft.location.trim() || 'Республика Крым'}
                </strong>
                {draft.withTravel && (
                  <span className="block text-xs text-[#6B1D2F] mt-0.5">
                    С выездом — Выезд оплачивается по договорённости
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="bg-[#F3ECE1] rounded-2xl p-6 border border-[#6B1D2F]/15 shadow-sm flex flex-col gap-4">
            <h3 className="font-serif text-lg font-bold text-[#1E1B18] border-b border-[#6B1D2F]/10 pb-2">
              Что входит в организацию под ключ
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#1E1B18]/85">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#B8925A]" /> Подобранная винная карта
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#B8925A]" /> Профессиональные бокалы
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#B8925A]" /> Игровое сукно, фишки и чехлы
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#B8925A]" /> Работа ведущего-сомелье
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#B8925A]" /> Индивидуальный сценарий вечера
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#B8925A]" /> Подготовка и сервис площадки
              </li>
            </ul>
          </div>

          <div className="bg-[#6B1D2F]/8 rounded-2xl p-6 border border-[#6B1D2F]/20 flex flex-col gap-3 text-center sm:text-left">
            <h4 className="font-serif text-base font-bold text-[#6B1D2F]">Контакты для подтверждения брони</h4>
            <p className="text-sm text-[#1E1B18]/80 leading-relaxed">
              Свяжитесь с нами в Telegram, MAX или по телефону {CONTACT_PHONE_DISPLAY}, чтобы согласовать винную карту и площадку:
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
              <a
                href={`${CONTACT_TELEGRAM_URL}?text=${encodeURIComponent(buildBookingMessage(draft))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#0088cc] text-white text-xs font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Telegram: {CONTACT_TELEGRAM_HANDLE}</span>
              </a>
              <a
                href={CONTACT_MAX_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#2C3E50] text-white text-xs font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>MAX: {CONTACT_PHONE_DISPLAY}</span>
              </a>
              <a
                href={CONTACT_PHONE_HREF}
                className="px-5 py-2.5 rounded-xl bg-[#6B1D2F] text-[#FAF6F0] text-xs font-semibold hover:bg-[#4A1220] transition-colors flex items-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer & Compliance Notice */}
        <div className="border-t border-[#6B1D2F]/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#1E1B18]/65 text-center sm:text-left">
          <p>
            18+. Услуги оказываются самозанятым специалистом (плательщиком НПД). Дистанционная продажа алкоголя не ведётся. Предварительный расчёт не является публичной офертой.
          </p>
          <div className="flex items-center gap-3 print:hidden shrink-0">
            <button
              onClick={handlePrint}
              className="px-5 py-2.5 rounded-xl bg-[#6B1D2F] text-[#FAF6F0] font-semibold hover:bg-[#4A1220] transition-colors flex items-center gap-2 shadow-sm"
            >
              <Printer className="w-4 h-4" />
              <span>Печать / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-[#6B1D2F]/30 text-[#6B1D2F] font-semibold hover:bg-[#6B1D2F]/5 transition-colors"
            >
              Закрыть
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- What Is Included Section ---
function ProgramIncludedSection() {
  return (
    <section className="bg-[#221418] text-[#FAF6F0] py-20 px-4 sm:px-8 border-y border-[#B8925A]/20">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-widest text-[#D4B07A] font-semibold">Всё включено</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold mt-2 text-[#FAF6F0]">
            Как проходит вечер с выездным сомелье и что входит в программу
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6F0]/80 mt-2">
            Мы берём на себя все организационные детали — от дегустационных бокалов и игрового сукна до подбора винной карты и атмосферы праздника.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <CheckItem
            title="Винная карта под ваш вкус"
            desc="Отборные вина проверенных виноделен Крыма, Европы и Нового Света, подобранные под выбранную программу."
          />
          <CheckItem
            title="Профессиональные бокалы"
            desc="Дегустационные бокалы правильной формы и сервировка зоны для каждого участника мероприятия."
          />
          <CheckItem
            title="Игровое сукно и реквизит"
            desc="Поле для винного казино, фишки, слепые чехлы для бутылок, дегустационные листы и ароматические подсказки."
          />
          <CheckItem
            title="Работа ведущего-сомелье"
            desc="Опытный выездной сомелье с харизмой и чувством юмора, который легко вовлечёт и новичков, и знатоков."
          />
          <CheckItem
            title="Индивидуальный сценарий"
            desc="Тайминг вечера адаптируется под формат ресторана, офисного корпоратива, свадьбы или домашнего праздника."
          />
          <CheckItem
            title="Удобный выезд по Крыму"
            desc="Работаем в Симферополе, Ялте, Севастополе и по всему полуострову — выезд оплачивается по договорённости."
          />
        </div>
      </div>
    </section>
  );
}

// --- Expanded SEO FAQ Section ---
function FaqSection() {
  return (
    <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-8 w-full flex flex-col gap-10 pt-4 scroll-mt-24">
      <div className="text-center">
        <span className="text-xs uppercase tracking-widest text-[#B8925A] font-semibold">Ответы на вопросы</span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E1B18] mt-2">
          Частые вопросы о винном казино, выездной дегустации вин и работе сомелье в Крыму
        </h2>
        <p className="text-sm text-[#1E1B18]/75 mt-2">
          Всё, что важно знать перед бронированием праздника в Симферополе, Ялте или Севастополе.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {FAQ_ITEMS.map((item, idx) => (
          <FaqItem key={item.question} question={item.question} answer={item.answer} defaultOpen={idx < 2} />
        ))}
      </div>
    </section>
  );
}

function CheckItem({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="p-6 rounded-2xl bg-[#2C1A20] border border-[#B8925A]/30 flex flex-col gap-3 shadow-sm">
      <div className="flex items-center gap-3">
        <CheckSquare className="w-5 h-5 text-[#D4B07A] shrink-0" />
        <h3 className="font-serif text-lg font-bold text-[#FAF6F0]">{title}</h3>
      </div>
      <p className="text-sm text-[#FAF6F0]/75 leading-relaxed">{desc}</p>
    </div>
  );
}

function FaqItem({
  question,
  answer,
  defaultOpen = false
}: {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border border-[#6B1D2F]/20 rounded-2xl bg-[#F3ECE1] overflow-hidden shadow-sm transition-all">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
      >
        <h3 className="font-serif text-lg font-bold text-[#1E1B18]">{question}</h3>
        {open ? (
          <ChevronUp className="w-5 h-5 text-[#6B1D2F] shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-[#6B1D2F] shrink-0" />
        )}
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-6 text-sm text-[#1E1B18]/85 leading-relaxed border-t border-[#6B1D2F]/15 pt-4 bg-[#E9DFD0]">
            {answer}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Footer ---
function Footer({ onScrollTo }: { onScrollTo: (id: string) => void }) {
  return (
    <footer className="bg-[#221418] text-[#FAF6F0] pt-16 pb-12 px-4 sm:px-8 border-t border-[#B8925A]/20 mt-auto print:hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-[#B8925A]/40 shrink-0 bg-[#F3ECE1] p-0.5 flex items-center justify-center">
                <SafeImage
                  src={LOGO_GLASSES_SRC}
                  alt="Эмблема Evgenika Club — выездной винный клуб в Крыму"
                  className="w-full h-full object-cover rounded-full"
                  title="Evgenika Club"
                />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-[#FAF6F0]">Evgenika Club</span>
            </div>
            <p className="text-sm text-[#FAF6F0]/75 max-w-md leading-relaxed">
              Выездное винное казино в Крыму, выездная и слепая дегустация вин, винная церемония и выездной сомелье на корпоратив, свадьбу, юбилей и день рождения в Симферополе, Ялте и Севастополе.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-[#D4B07A] font-semibold">Навигация</span>
            <button
              onClick={() => onScrollTo('programs-section')}
              className="text-left text-sm text-[#FAF6F0]/80 hover:text-white transition-colors"
            >
              Программы и цены
            </button>
            <button
              onClick={() => onScrollTo('occasions-section')}
              className="text-left text-sm text-[#FAF6F0]/80 hover:text-white transition-colors"
            >
              Поводы и площадки
            </button>
            <button
              onClick={() => onScrollTo('calculator-section')}
              className="text-left text-sm text-[#FAF6F0]/80 hover:text-white transition-colors"
            >
              Калькулятор вечера
            </button>
            <button
              onClick={() => onScrollTo('faq')}
              className="text-left text-sm text-[#FAF6F0]/80 hover:text-white transition-colors"
            >
              Вопросы и ответы
            </button>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-[#D4B07A] font-semibold">Контакты и бронь</span>
            <span className="text-sm text-[#FAF6F0]/80">
              Республика Крым: Симферополь, Ялта, Севастополь и ЮБК
            </span>
            <a
              href={CONTACT_PHONE_HREF}
              className="text-base text-[#FAF6F0] hover:text-[#D4B07A] transition-colors font-semibold inline-flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-[#D4B07A]" />
              <span>{CONTACT_PHONE_DISPLAY}</span>
            </a>
            <div className="flex flex-wrap items-center gap-4 text-sm pt-1">
              <a
                href={CONTACT_TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4B07A] hover:underline font-medium"
              >
                Telegram: {CONTACT_TELEGRAM_HANDLE}
              </a>
              <a
                href={CONTACT_MAX_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4B07A] hover:underline font-medium"
              >
                MAX: {CONTACT_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#B8925A]/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6F0]/65">
          <p>© {new Date().getFullYear()} Evgenika Club. Все права защищены. Самозанятый (НПД).</p>
          <p className="text-center sm:text-right max-w-xl">
            18+. Услуги проведения винных игр и дегустаций оказываются самозанятым специалистом (плательщиком НПД). Дистанционная продажа алкоголя не осуществляется. Предварительные расчёты не являются публичной офертой.
          </p>
        </div>
      </div>
    </footer>
  );
}
