import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const SITE_ORIGIN = 'https://evgenika-club.ru';
const YANDEX_METRICA_ID = '114710250';

function findOgImageUrl(distDir) {
  const assetsDir = path.join(distDir, 'assets');
  if (fs.existsSync(assetsDir)) {
    const files = fs.readdirSync(assetsDir);
    const logoFile = files.find(
      (name) => name.startsWith('logo_two_wine_glasses_') && /\.(jpg|jpeg|png|webp)$/i.test(name)
    );
    if (logoFile) {
      return `${SITE_ORIGIN}/assets/${logoFile}`;
    }
  }
  return `${SITE_ORIGIN}/favicon.svg`;
}

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

const ROUTES = [
  {
    id: 'home',
    outFile: 'index.html',
    canonicalUrl: `${SITE_ORIGIN}/`,
    title: 'Винное казино в Крыму: Симферополь, Ялта, Севастополь | Выездной сомелье',
    description:
      'Выездное винное казино в Крыму (3 000 ₽/гость), винная и слепая дегустация вин, винная церемония и выездной сомелье (2 500 ₽/гость) в Симферополе, Ялте и Севастополе на корпоратив 18+, день рождения и праздник.',
    twitterDescription:
      'Выездное винное казино в Крыму (3 000 ₽/гость), винная и слепая дегустация вин, винная церемония и выездной сомелье (2 500 ₽/гость) в Симферополе, Ялте и Севастополе.',
    h1: 'Винное казино в Крыму: Симферополь, Ялта, Севастополь — выездной сомелье и дегустации',
    introText:
      'Проводим выездное винное казино (3 000 ₽/гость), винную и слепую дегустацию вин и винную церемонию / выездного сомелье (2 500 ₽/гость) по всему Крыму. Выезд оплачивается по договорённости. Телефон и MAX: +7 930 815 42 30, Telegram: @kulikovaevm.',
    serviceName: 'Evgenika Club — Винное казино в Крыму',
    serviceType:
      'Винное казино в Крыму, выездная дегустация вин, слепая дегустация вин, винная церемония и выездной сомелье',
    serviceDescription:
      'Выездное винное казино в Крыму, винная церемония, слепая дегустация вин и выездной сомелье на новогодний корпоратив, день рождения, девичник или праздник для взрослых 18+ в Симферополе, Ялте и Севастополе.',
    offerCatalogName: 'Программы Evgenika Club',
    offerNames: [
      'Винное казино',
      'Винная дегустация',
      'Слепая дегустация',
      'Винная церемония / Выездной сомелье'
    ],
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Республика Крым' },
      { '@type': 'City', name: 'Симферополь' },
      { '@type': 'City', name: 'Севастополь' },
      { '@type': 'City', name: 'Ялта' }
    ],
    faqItems: [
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
        question: 'Сколько стоит выездной сомелье на корпоратив, день рождения или праздник?',
        answer:
          'Стоимость зависит от выбранной программы и числа участников: «Винное казино» — 3 000 ₽ за гостя, «Винная дегустация», «Слепая дегустация» и «Винная церемония / Выездной сомелье» — 2 500 ₽ за гостя. Укажите точное число гостей в калькуляторе; выезд оплачивается по договорённости.'
      },
      {
        question: 'Можно ли заказать интерактив на новогодний корпоратив в ресторане или офисе и корпоратив на Новый год для компании?',
        answer:
          'Конечно! Мы проводим корпоратив на Новый год для компании и привозим всё необходимое для интерактива в ресторане или офисе: игровое сукно, фишки, слепые чехлы, профессиональные бокалы и продуманную винную карту. Это интеллигентные развлечения на корпоратив для взрослых 18+ в Крыму.'
      },
      {
        question: 'Сколько длится программа и как забронировать дату?',
        answer:
          'Стандартная программа длится от 1,5 до 2 часов и гибко встраивается в тайминг банкета, фуршета или корпоратива. Для бронирования рассчитайте стоимость в калькуляторе и отправьте заявку в Telegram @kulikovaevm, в MAX или по телефону +7 930 815 42 30.'
      }
    ]
  },
  {
    id: 'simferopol',
    outFile: 'simferopol/index.html',
    canonicalUrl: `${SITE_ORIGIN}/simferopol/`,
    title: 'Винное казино и выездной сомелье в Симферополе | Evgenika Club',
    description:
      'Выездное винное казино в Симферополе и Крыму (3 000 ₽/гость), винная и слепая дегустация вин, винная церемония и выездной сомелье (2 500 ₽/гость) на корпоратив 18+, день рождения и праздник.',
    twitterDescription:
      'Выездное винное казино, дегустация вин и выездной сомелье в Симферополе для корпоративов 18+, дней рождения и частных праздников.',
    h1: 'Винное казино, дегустации и выездной сомелье в Симферополе',
    introText:
      'Организуем винное казино (3 000 ₽/гость), выездную и слепую дегустацию вин и винную церемонию / выездного сомелье (2 500 ₽/гость) в Симферополе и Республике Крым — в ресторанах, офисах, лофтах и загородных домах. Выезд оплачивается по договорённости. Телефон и MAX: +7 930 815 42 30, Telegram: @kulikovaevm.',
    serviceName: 'Evgenika Club — Винное казино и выездной сомелье в Симферополе',
    serviceType:
      'Винное казино, выездная и слепая дегустация вин, винная церемония и выездной сомелье в Симферополе',
    serviceDescription:
      'Выездное винное казино, винная и слепая дегустация вин и выездной сомелье в Симферополе в ресторане, офисе, лофте или загородном доме на корпоратив 18+, день рождения и праздник.',
    offerCatalogName: 'Программы Evgenika Club в Симферополе',
    offerNames: [
      'Винное казино в Симферополе',
      'Винная дегустация в Симферополе',
      'Слепая дегустация в Симферополе',
      'Винная церемония / Выездной сомелье в Симферополе'
    ],
    areaServed: [
      { '@type': 'City', name: 'Симферополь' },
      { '@type': 'AdministrativeArea', name: 'Республика Крым' }
    ],
    faqItems: [
      {
        question: 'Сколько стоит винное казино и выездная дегустация вин в Симферополе?',
        answer:
          '«Винное казино» стоит 3 000 ₽ за гостя, а «Винная дегустация», «Слепая дегустация» и «Винная церемония / Выездной сомелье» — 2 500 ₽ за гостя. Точную предварительную сумму можно сразу посчитать в калькуляторе; выезд оплачивается по договорённости.'
      },
      {
        question: 'Можно ли провести винное казино в офисе или ресторане Симферополя?',
        answer:
          'Да! Мы привозим всё необходимое в любой офис, ресторан, лофт или загородный дом в Симферополе: игровое сукно, фишки, слепые чехлы, профессиональные бокалы и согласованную винную карту. От площадки нужен только стол.'
      },
      {
        question: 'Подойдёт ли формат для необычного дня рождения или корпоратива 18+ в Симферополе?',
        answer:
          'Безусловно. Винное казино и выездной сомелье в Симферополе одинаково отлично работают как для корпоратива на Новый год для компании, так и для необычного дня рождения, юбилея или девичника в кругу друзей 18+.'
      },
      {
        question: 'Как забронировать дату в Симферополе?',
        answer:
          'Укажите программу и число гостей в калькуляторе на этой странице и отправьте заявку в Telegram @kulikovaevm, в MAX или по телефону +7 930 815 42 30. Мы согласуем дату, площадку и подборку вин.'
      }
    ]
  },
  {
    id: 'sevastopol',
    outFile: 'sevastopol/index.html',
    canonicalUrl: `${SITE_ORIGIN}/sevastopol/`,
    title: 'Винное казино и дегустации в Севастополе | Evgenika Club',
    description:
      'Винное казино в Севастополе (3 000 ₽/гость), слепая и винная дегустация, винная церемония и выездной сомелье (2 500 ₽/гость) на корпоратив 18+, праздник и камерный вечер.',
    twitterDescription:
      'Выездное винное казино, слепая дегустация вин и выездной сомелье в Севастополе, Балаклаве и на Фиоленте.',
    h1: 'Винное казино и винные дегустации в Севастополе',
    introText:
      'Проводим винное казино (3 000 ₽/гость), винную и слепую дегустацию вин и винную церемонию / выездного сомелье (2 500 ₽/гость) в Севастополе, Балаклаве и на Фиоленте. Выезд оплачивается по договорённости. Телефон и MAX: +7 930 815 42 30, Telegram: @kulikovaevm.',
    serviceName: 'Evgenika Club — Винное казино и дегустации в Севастополе',
    serviceType:
      'Винное казино, выездная дегустация вин, слепая дегустация вин, винная церемония и выездной сомелье в Севастополе',
    serviceDescription:
      'Выездное винное казино, дегустация вин и выездной сомелье в Севастополе, Балаклаве и на Фиоленте для корпоративов 18+, дней рождения, свадеб и девичников.',
    offerCatalogName: 'Программы Evgenika Club в Севастополе',
    offerNames: [
      'Винное казино в Севастополе',
      'Винная дегустация в Севастополе',
      'Слепая дегустация в Севастополе',
      'Винная церемония / Выездной сомелье в Севастополе'
    ],
    areaServed: [
      { '@type': 'City', name: 'Севастополь' },
      { '@type': 'AdministrativeArea', name: 'Республика Крым' }
    ],
    faqItems: [
      {
        question: 'Сколько стоит винное казино и выездная дегустация в Севастополе?',
        answer:
          'Стоимость «Винного казино» составляет 3 000 ₽ за гостя; «Винная дегустация», «Слепая дегустация» и «Винная церемония / Выездной сомелье» — 2 500 ₽ за гостя. Выезд в Севастополь, Балаклаву и пригород оплачивается по договорённости.'
      },
      {
        question: 'Включаете ли вы в дегустацию крымские и севастопольские вина?',
        answer:
          'Да, по вашему желанию мы можем собрать сет из ярких вин Севастополя и Крыма или сопоставить их в слепой дегустации с винами Европы и Нового Света — это вызывает особый восторг у гостей.'
      },
      {
        question: 'Как организовать необычный день рождения или девичник в Севастополе?',
        answer:
          'Выберите программу в калькуляторе («Винное казино», «Слепая дегустация» или «Винная церемония»), укажите точное число гостей и дату. Мы адаптируем сценарий и винную карту под вкусы вашей компании.'
      },
      {
        question: 'Как связаться для бронирования в Севастополе?',
        answer:
          'Напишите нам в Telegram @kulikovaevm, в MAX или позвоните по телефону +7 930 815 42 30 — мы быстро проверим свободные даты и подготовим индивидуальный расчёт.'
      }
    ]
  },
  {
    id: 'yalta',
    outFile: 'yalta/index.html',
    canonicalUrl: `${SITE_ORIGIN}/yalta/`,
    title: 'Винное казино и винная церемония в Ялте и на ЮБК | Evgenika Club',
    description:
      'Винное казино в Ялте и на ЮБК (3 000 ₽/гость), винная и слепая дегустация вин, винная церемония и выездной сомелье (2 500 ₽/гость) на праздник, юбилей или корпоратив 18+.',
    twitterDescription:
      'Выездное винное казино, винная церемония и дегустация вин в Ялте и на Южном берегу Крыма.',
    h1: 'Винное казино, винная церемония и дегустации в Ялте и на ЮБК',
    introText:
      'Проводим винное казино (3 000 ₽/гость), выездную и слепую дегустацию вин и торжественную винную церемонию / выездного сомелье (2 500 ₽/гость) в Ялте, Гурзуфе, Алупке и Форосе. Выезд оплачивается по договорённости. Телефон и MAX: +7 930 815 42 30, Telegram: @kulikovaevm.',
    serviceName: 'Evgenika Club — Винное казино и винная церемония в Ялте и на ЮБК',
    serviceType:
      'Винное казино, винная церемония, выездная и слепая дегустация вин и выездной сомелье в Ялте и на ЮБК',
    serviceDescription:
      'Выездное винное казино, торжественная винная церемония и дегустация вин в Ялте, Гурзуфе, Ливадии, Форосе и на ЮБК на виллах, в отелях и ресторанах.',
    offerCatalogName: 'Программы Evgenika Club в Ялте и на ЮБК',
    offerNames: [
      'Винное казино в Ялте',
      'Винная дегустация в Ялте',
      'Слепая дегустация в Ялте',
      'Винная церемония / Выездной сомелье в Ялте'
    ],
    areaServed: [
      { '@type': 'City', name: 'Ялта' },
      { '@type': 'AdministrativeArea', name: 'Южный берег Крыма' },
      { '@type': 'AdministrativeArea', name: 'Республика Крым' }
    ],
    faqItems: [
      {
        question: 'Сколько стоит винное казино и винная церемония в Ялте?',
        answer:
          '«Винное казино» — 3 000 ₽ за гостя; «Винная дегустация», «Слепая дегустация» и «Винная церемония / Выездной сомелье» — 2 500 ₽ за гостя. Выезд в Ялту, Гурзуф, Ливадию, Форос и другие города ЮБК оплачивается по договорённости.'
      },
      {
        question: 'Подходит ли винная церемония для свадьбы или девичника в Ялте?',
        answer:
          'Да! Винная церемония в Ялте идеально украшает свадебный фуршет, девичник или юбилей на вилле и в отеле. Выездной сомелье отвечает за правильную температуру подачи, красивые бокалы, гастропары и лёгкое общение с гостями.'
      },
      {
        question: 'Вы привозите бокалы и реквизит на виллы ЮБК?',
        answer:
          'Да, мы полностью автономны: привозим профессиональные дегустационные бокалы, игровое сукно, фишки, слепые чехлы и согласованную подборку вин. От площадки нужен только стол и удобный доступ.'
      },
      {
        question: 'Как заказать выездного сомелье в Ялту или на ЮБК?',
        answer:
          'Рассчитайте бюджет в калькуляторе ниже, отметьте пункт «С выездом» и отправьте готовую заявку в Telegram @kulikovaevm, в MAX или по телефону +7 930 815 42 30.'
      }
    ]
  },
  {
    id: 'vyezdnoy-somele',
    outFile: 'vyezdnoy-somele/index.html',
    canonicalUrl: `${SITE_ORIGIN}/vyezdnoy-somele/`,
    title: 'Выездной сомелье и слепая дегустация вин в Крыму | Evgenika Club',
    description:
      'Выездной сомелье, слепая и классическая дегустация вин и винная церемония (2 500 ₽/гость), а также винное казино (3 000 ₽/гость) по всему Крыму для гостей 18+.',
    twitterDescription:
      'Выездной сомелье и слепая дегустация вин на мероприятие в Симферополе, Ялте и Севастополе.',
    h1: 'Выездной сомелье и слепая дегустация вин в Крыму',
    introText:
      'Закажите выездного сомелье, слепую дегустацию вин или винную церемонию (2 500 ₽/гость), а также винное казино (3 000 ₽/гость) в Симферополе, Ялте, Севастополе и по всему Крыму. Выезд оплачивается по договорённости. Телефон и MAX: +7 930 815 42 30, Telegram: @kulikovaevm.',
    serviceName: 'Evgenika Club — Выездной сомелье и слепая дегустация вин в Крыму',
    serviceType:
      'Выездной сомелье, слепая дегустация вин, выездная дегустация вин, винная церемония и винное казино',
    serviceDescription:
      'Услуги выездного сомелье на корпоратив, день рождения, свадьбу и юбилей, слепая и авторская дегустация вин на мероприятие в Симферополе, Ялте, Севастополе и по всему Крыму.',
    offerCatalogName: 'Услуги выездного сомелье Evgenika Club',
    offerNames: [
      'Слепая дегустация',
      'Винная дегустация',
      'Винная церемония / Выездной сомелье',
      'Винное казино'
    ],
    offerPrices: ['2500', '2500', '2500', '3000'],
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Республика Крым' },
      { '@type': 'City', name: 'Симферополь' },
      { '@type': 'City', name: 'Севастополь' },
      { '@type': 'City', name: 'Ялта' }
    ],
    faqItems: [
      {
        question: 'Как проходит слепая дегустация вин на мероприятие?',
        answer:
          'Все бутылки подаются в непрозрачных чехлах под номерами. Сомелье шаг за шагом знакомит гостей с техникой оценки цвета, аромата и вкуса, даёт деликатные подсказки, а затем раскрывает каждый образец с интересной историей о регионе и винодельне.'
      },
      {
        question: 'Сколько стоят услуги выездного сомелье в Крыму?',
        answer:
          '«Винная дегустация», «Слепая дегустация» и «Винная церемония / Выездной сомелье» стоят 2 500 ₽ за гостя, а формат «Винное казино» — 3 000 ₽ за гостя. Выезд в Симферополь, Ялту, Севастополь и другие города Крыма оплачивается по договорённости.'
      },
      {
        question: 'Можно ли пригласить выездного сомелье на корпоратив, день рождения или свадьбу?',
        answer:
          'Да, мы работаем на корпоративах, днях рождения, свадьбах, девичниках, юбилеях и деловых ужинах. Подбираем винный сет под формат меню, бюджет и предпочтения гостей.'
      },
      {
        question: 'Нужно ли самостоятельно покупать бокалы или реквизит?',
        answer:
          'Нет, выездной сомелье привозит профессиональные дегустационные бокалы, слепые чехлы, карточки и всё необходимое для сервировки. Для бронирования напишите в Telegram @kulikovaevm, в MAX или позвоните +7 930 815 42 30.'
      }
    ]
  },
  {
    id: 'korporativ',
    outFile: 'korporativ/index.html',
    canonicalUrl: `${SITE_ORIGIN}/korporativ/`,
    title: 'Винное казино на новогодний корпоратив и праздник 18+ в Крыму | Evgenika Club',
    description:
      'Винное казино (3 000 ₽/гость), дегустации и выездной сомелье (2 500 ₽/гость) на новогодний корпоратив и праздник 18+ в Симферополе, Ялте, Севастополе и по всему Крыму.',
    twitterDescription:
      'Интерактив на новогодний корпоратив в ресторане или офисе и развлечения на корпоратив 18+ в Крыму.',
    h1: 'Винное казино и дегустации на корпоратив 18+ в Крыму',
    introText:
      'Интерактив на новогодний корпоратив в ресторане или офисе и развлечения на корпоратив для взрослых 18+ в Крыму: винное казино (3 000 ₽/гость), винная и слепая дегустация вин и выездной сомелье (2 500 ₽/гость). Выезд оплачивается по договорённости. Телефон и MAX: +7 930 815 42 30, Telegram: @kulikovaevm.',
    serviceName: 'Evgenika Club — Винное казино на новогодний корпоратив и праздник 18+ в Крыму',
    serviceType:
      'Винное казино на новогодний корпоратив, развлечения на корпоратив 18+, выездная дегустация вин и выездной сомелье в Крыму',
    serviceDescription:
      'Интерактив на новогодний корпоратив в ресторане или офисе, корпоратив на Новый год для компании и организация праздников для взрослых 18+ в Симферополе, Ялте, Севастополе и по всему Крыму.',
    offerCatalogName: 'Корпоративные программы Evgenika Club',
    offerNames: [
      'Винное казино на корпоратив',
      'Винная дегустация на корпоратив',
      'Слепая дегустация на корпоратив',
      'Винная церемония / Выездной сомелье на корпоратив'
    ],
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Республика Крым' },
      { '@type': 'City', name: 'Симферополь' },
      { '@type': 'City', name: 'Севастополь' },
      { '@type': 'City', name: 'Ялта' }
    ],
    faqItems: [
      {
        question: 'Можно ли провести интерактив на новогодний корпоратив прямо в офисе или ресторане?',
        answer:
          'Да! Мы полностью мобильны и привозим игровое сукно, фишки, слепые чехлы, профессиональные бокалы и винную карту в любой ресторан, банкетный зал, лофт или офис в Симферополе, Ялте, Севастополе и по всему Крыму.'
      },
      {
        question: 'Сколько стоит корпоратив на Новый год для компании с винным казино или сомелье?',
        answer:
          'Стоимость рассчитывается по числу гостей: «Винное казино» — 3 000 ₽ за участника, «Винная дегустация», «Слепая дегустация» и «Винная церемония / Выездной сомелье» — 2 500 ₽ за участника. Выезд оплачивается по договорённости.'
      },
      {
        question: 'Сколько человек может участвовать в корпоративной программе 18+?',
        answer:
          'Винное казино и дегустации комфортно проходят для компаний от 6 до 40 и более человек — при большом коллективе мы организуем командный формат ставок, чтобы каждый сотрудник был вовлечён в игру.'
      },
      {
        question: 'Как получить коммерческое предложение и забронировать дату на декабрь?',
        answer:
          'Укажите программу и точное число гостей в калькуляторе, нажмите «Открыть коммерческое предложение (КП)» для сохранения в PDF и отправьте заявку в Telegram @kulikovaevm, в MAX или по телефону +7 930 815 42 30.'
      }
    ]
  }
];

function extractBuiltAssetTags(baseHtml) {
  const scriptMatches = (baseHtml.match(/<script\b[^>]*type="module"[^>]*><\/script>/gi) || []).filter((tag) =>
    /src="\/assets\//i.test(tag)
  );
  const preloadMatches = (baseHtml.match(/<link\b[^>]*rel="modulepreload"[^>]*>/gi) || []).filter((tag) =>
    /href="\/assets\//i.test(tag)
  );
  const styleMatches = (baseHtml.match(/<link\b[^>]*rel="stylesheet"[^>]*>/gi) || []).filter((tag) =>
    /href="\/assets\//i.test(tag)
  );
  if (scriptMatches.length === 0) {
    throw new Error('Static HTML generator: could not find Vite module script tag in dist/index.html');
  }
  return {
    headAssetTags: [...preloadMatches, ...styleMatches].join('\n    '),
    bodyScriptTags: scriptMatches.join('\n    ')
  };
}

function renderRouteHtml(route, ogImageUrl, headAssetTags, bodyScriptTags) {
  const prices = route.offerPrices || ['3000', '2500', '2500', '2500'];
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: route.serviceName,
    image: ogImageUrl,
    serviceType: route.serviceType,
    description: route.serviceDescription,
    url: route.canonicalUrl,
    telephone: '+7-930-815-42-30',
    areaServed: route.areaServed,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: route.offerCatalogName,
      itemListElement: route.offerNames.map((name, idx) => {
        const price = prices[idx] || '2500';
        const formatted = price === '3000' ? '3 000' : '2 500';
        return {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name },
          price,
          priceCurrency: 'RUB',
          description: `${formatted} ₽ за гостя. Выезд оплачивается по договорённости.`
        };
      })
    }
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: route.faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };

  const extraHeadBlock = headAssetTags ? `\n    ${headAssetTags}` : '';

  return `<!doctype html>
<html lang="ru" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtmlText(route.title)}</title>
    <meta name="description" content="${escapeHtmlAttr(route.description)}" />
    <meta property="og:title" content="${escapeHtmlAttr(route.title)}" />
    <meta property="og:description" content="${escapeHtmlAttr(route.description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />
    <link rel="canonical" href="${escapeHtmlAttr(route.canonicalUrl)}" />
    <meta property="og:url" content="${escapeHtmlAttr(route.canonicalUrl)}" />
    <meta property="og:locale" content="ru_RU" />
    <meta property="og:site_name" content="Evgenika Club" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtmlAttr(route.title)}" />
    <meta name="twitter:description" content="${escapeHtmlAttr(route.twitterDescription)}" />
    <meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />
    <meta name="twitter:url" content="${escapeHtmlAttr(route.canonicalUrl)}" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" href="/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

    <!-- Schema.org JSON-LD Structured Data -->
    <script type="application/ld+json">
${JSON.stringify(serviceJsonLd, null, 2)}
    </script>
    <script type="application/ld+json">
${JSON.stringify(faqJsonLd, null, 2)}
    </script>

    <!-- Yandex.Metrika counter -->
    <script type="text/javascript">
        (function(m,e,t,r,i,k,a){
            m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();
            for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
            k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
        })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${YANDEX_METRICA_ID}', 'ym');

        ym(${YANDEX_METRICA_ID}, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
    </script>
    <!-- /Yandex.Metrika counter -->${extraHeadBlock}
  </head>
  <body>
    <!-- Yandex.Metrika noscript -->
    <noscript><div><img src="https://mc.yandex.ru/watch/${YANDEX_METRICA_ID}" style="position:absolute; left:-9999px;" alt="" /></div></noscript>
    <!-- /Yandex.Metrika noscript -->
    <div id="root" data-page="${escapeHtmlAttr(route.id)}">
      <main>
        <h1>${escapeHtmlText(route.h1)}</h1>
        <p>${escapeHtmlText(route.introText)}</p>
        <nav>
          <a href="/">Главная</a>
          <a href="/simferopol/">Симферополь</a>
          <a href="/sevastopol/">Севастополь</a>
          <a href="/yalta/">Ялта и ЮБК</a>
          <a href="/vyezdnoy-somele/">Выездной сомелье</a>
          <a href="/korporativ/">Корпоратив 18+</a>
        </nav>
      </main>
    </div>
    ${bodyScriptTags}
  </body>
</html>
`;
}

export function generateDistPages(distDir = DIST_DIR) {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Static HTML generator: ${indexHtmlPath} not found. Run vite build first.`);
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  const { headAssetTags, bodyScriptTags } = extractBuiltAssetTags(baseHtml);
  const ogImageUrl = findOgImageUrl(distDir);

  for (const route of ROUTES) {
    const html = renderRouteHtml(route, ogImageUrl, headAssetTags, bodyScriptTags);
    const outPath = path.join(distDir, route.outFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
  }

  // Strict disk-read assertion pass across every generated HTML file in dist/
  const seenTitles = new Set();
  const seenDescriptions = new Set();
  const seenCanonicals = new Set();
  const seenDataPages = new Set();
  const seenH1s = new Set();

  for (const route of ROUTES) {
    const outPath = path.join(distDir, route.outFile);
    if (!fs.existsSync(outPath)) {
      throw new Error(`ASSERTION FAILED: missing generated file on disk: ${outPath}`);
    }

    const diskHtml = fs.readFileSync(outPath, 'utf8');
    const checkTitle = diskHtml.match(/<title>(.*?)<\/title>/)?.[1];
    const checkDesc = diskHtml.match(/<meta name="description" content="(.*?)"/)?.[1];
    const checkOgTitle = diskHtml.match(/<meta property="og:title" content="(.*?)"/)?.[1];
    const checkOgDesc = diskHtml.match(/<meta property="og:description" content="(.*?)"/)?.[1];
    const checkOgUrl = diskHtml.match(/<meta property="og:url" content="(.*?)"/)?.[1];
    const checkCanonical = diskHtml.match(/<link rel="canonical" href="(.*?)"/)?.[1];
    const checkDataPage = diskHtml.match(/<div id="root" data-page="(.*?)"/)?.[1];
    const checkH1 = diskHtml.match(/<h1>(.*?)<\/h1>/)?.[1];

    if (
      checkTitle !== route.title ||
      checkDesc !== route.description ||
      checkOgTitle !== route.title ||
      checkOgDesc !== route.description ||
      checkOgUrl !== route.canonicalUrl ||
      checkCanonical !== route.canonicalUrl ||
      checkDataPage !== route.id ||
      checkH1 !== route.h1
    ) {
      throw new Error(
        `ASSERTION FAILED for ${route.outFile}: expected data-page="${route.id}" & canonical="${route.canonicalUrl}", got data-page="${checkDataPage}" & canonical="${checkCanonical}"`
      );
    }

    if (route.id !== 'home') {
      if (
        diskHtml.includes('data-page="home"') ||
        diskHtml.includes(`<link rel="canonical" href="${SITE_ORIGIN}/"`) ||
        diskHtml.includes(`<meta property="og:url" content="${SITE_ORIGIN}/"`)
      ) {
        throw new Error(`ASSERTION FAILED: homepage metadata leaked into subpage ${route.outFile}`);
      }
    }

    if (!/\/assets\/main-[^"]+\.css/i.test(diskHtml) || !/\/assets\/main-[^"]+\.js/i.test(diskHtml)) {
      throw new Error(`ASSERTION FAILED: built /assets/main-*.css or /assets/main-*.js missing in ${route.outFile}`);
    }

    if (
      seenTitles.has(checkTitle) ||
      seenDescriptions.has(checkDesc) ||
      seenCanonicals.has(checkCanonical) ||
      seenDataPages.has(checkDataPage) ||
      seenH1s.has(checkH1)
    ) {
      throw new Error(`ASSERTION FAILED: duplicate metadata detected on ${route.outFile}`);
    }

    seenTitles.add(checkTitle);
    seenDescriptions.add(checkDesc);
    seenCanonicals.add(checkCanonical);
    seenDataPages.add(checkDataPage);
    seenH1s.add(checkH1);
  }

  console.log(`Generated and verified ${ROUTES.length} distinct static pages in ${distDir}`);
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isCli) {
  try {
    generateDistPages();
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
}
