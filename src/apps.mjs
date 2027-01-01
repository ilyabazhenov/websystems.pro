// Единственный источник правды о программах. Новая программа: запись здесь, место в GROUPS, сценка в scenes.mjs,
// цвета .c-<id> в assets/site.css, иконка в assets/icons/. Затем npm run build и npm test.
//
// icon      файл иконки; pad: true, если в самой иконке нет полей по сетке macOS
// what      что это, в двух-четырёх словах
// pain      помеха: строка списка, до 33 знаков
// fix, text решение и объяснение простыми словами
// terms     системы и условия; номеров версий здесь не пишем
// site      сайт по языкам; siteLang: язык сайта, если он один на всех
// get       откуда скачать: mac и win. Есть на сайте раздел с установкой, значит ведём в него: там кнопка и шаги.
//           Вышла версия для Windows, значит дописать win и поправить terms
// winLater  версия для Windows задумана: гостю с Windows пишем «пока нет», а не «не для Windows»
// call      тексты для истории одного созвона: там каждая программа делает одно дело
const gh = (repo, tail = 'releases/latest') => `https://github.com/ilyabazhenov/${repo}/${tail}`;
const same = (url) => ({ ru: url, en: url });

export const APPS = {
  owawidget: {
    name: 'OWA Widget', icon: 'owawidget.svg', category: 'BusinessApplication', os: ['macOS'], free: true,
    what: { ru: 'Календарь и рабочая почта', en: 'Calendar and work email' },
    pain: { ru: 'Ссылка на созвон потерялась в почте', en: 'The call link is lost in email' },
    fix: { ru: 'Созвон через две минуты. Ссылка уже здесь', en: 'The call is in two minutes. Here’s the link' },
    text: {
      ru: 'Показывает встречи рядом с часами и сам находит ссылку на Zoom, Teams или Meet. Там же отвечаете на приглашения, подбираете время, когда свободны все, и читаете рабочую почту.',
      en: 'Shows your meetings next to the clock and finds the Zoom, Teams or Meet link for you. You can also answer invitations, find a time when everyone is free and read your work email.',
    },
    terms: { ru: 'Mac · бесплатно · почта и подбор времени для Exchange', en: 'Mac · free · email and finding a free slot need Exchange' },
    site: { ru: 'https://ilyabazhenov.github.io/mac-owa-widget/ru/', en: 'https://ilyabazhenov.github.io/mac-owa-widget/' },
    get: { mac: { ru: 'https://ilyabazhenov.github.io/mac-owa-widget/ru/#install', en: 'https://ilyabazhenov.github.io/mac-owa-widget/#install' } }, winLater: true,
    call: {
      time: '9:58',
      what: { ru: 'Календарь встреч', en: 'Meeting calendar' },
      fix: { ru: 'Созвон через две минуты. Ссылка уже здесь', en: 'The call is in two minutes. Here’s the link' },
      text: {
        ru: 'Показывает ваши встречи рядом с часами и сам находит ссылку на Zoom, Teams или Meet. Нажмите «Подключиться», и вы на созвоне.',
        en: 'Shows your meetings next to the clock and finds the Zoom, Teams or Meet link for you. Press Join and you’re on the call.',
      },
    },
  },
  kelvin: {
    name: 'Kelvin', icon: 'kelvin.webp', category: 'UtilitiesApplication', os: ['macOS'], free: true,
    what: { ru: 'Микрофон без шума', en: 'Noise-free microphone' },
    pain: { ru: 'На звонке слышно весь офис', en: 'The whole office is on your call' },
    fix: { ru: 'Слышно вас, а не офис', en: 'They hear you, not the office' },
    text: {
      ru: 'Убирает из звонка шум вокруг, а голос делает теплее и ближе. Один раз выберите Kelvin вместо обычного микрофона в Zoom, Meet или Teams.',
      en: 'Takes the noise around you out of the call and makes your voice warmer and closer. Pick Kelvin once instead of your usual microphone in Zoom, Meet or Teams.',
    },
    terms: { ru: 'Mac · бесплатно · на английском', en: 'Mac · free' },
    site: same('https://kelvinmic.app/'), siteLang: 'en',
    get: { mac: gh('kelvin', 'releases/latest/download/Kelvin.dmg') },
    call: { time: '10:14' },
  },
  voicegrep: {
    name: 'VoiceGrep', icon: 'voicegrep.svg', category: 'BusinessApplication', os: ['macOS'], free: true,
    what: { ru: 'Запись и расшифровка звонков', en: 'Call recording and transcripts' },
    pain: { ru: 'Никто не помнит, кто что обещал', en: 'Who promised what? No idea' },
    fix: { ru: 'Весь разговор в тексте. По именам', en: 'The whole call as text. Name by name' },
    text: {
      ru: 'Сам записывает созвон и превращает его в текст: видно, кто и что сказал. Потом спросите, что обещала Аня, и он найдёт это место в прошлых встречах. Расшифровка идёт на вашем Mac, а не в облаке.',
      en: 'Records the call by itself and turns it into text, so you can see who said what. Later, ask what Anna promised and it finds the moment in past meetings. Transcription runs on your Mac, not in the cloud.',
    },
    terms: { ru: 'Mac · бесплатно, ключ по запросу · для вопросов нужна модель ИИ', en: 'Mac · free, key on request · questions need an AI model · interface in Russian' },
    site: { ru: 'https://voicegrep.com/ru/', en: 'https://voicegrep.com/' },
    // releases/latest в его репозитории отдаёт модели, а не программу: ведём в раздел установки
    get: { mac: { ru: 'https://voicegrep.com/ru/#t-install', en: 'https://voicegrep.com/#t-install' } }, winLater: true,
    call: {
      time: '10:40',
      text: {
        ru: 'Записывает созвон и превращает его в текст: видно, кто и что сказал. Людей узнаёт по голосу. Расшифровка идёт на вашем Mac, а не в облаке.',
        en: 'Records the call and turns it into text, so you can see who said what. It knows people by their voice. Transcription runs on your Mac, not in the cloud.',
      },
    },
  },
  lotsman: {
    name: 'Lotsman', icon: 'lotsman.svg', category: 'BusinessApplication', os: ['macOS', 'Windows'], free: true,
    what: { ru: 'ИИ-помощник руководителя', en: 'AI assistant for managers' },
    pain: { ru: 'Всё раскидано: почта, чаты, Jira', en: 'It’s all over: mail, chats, Jira' },
    fix: { ru: '«Где мы по проекту?» Ответ уже собран', en: '“Where are we on this?” The answer is ready' },
    text: {
      ru: 'Видит ваши встречи, почту, чаты, Jira и файлы, которые вы подключили. Спросите обычными словами: он найдёт ответ, посчитает и соберёт отчёт, таблицу, слайды или письмо. Отправляете его вы.',
      en: 'Sees the meetings, mail, chats, Jira and files you have connected. Ask in plain words: it finds the answer, does the maths and puts together a report, a spreadsheet, slides or an email. You are the one who sends it.',
    },
    terms: { ru: 'Mac и Windows · бесплатно, модель ИИ оплачивается отдельно', en: 'Mac and Windows · free, you pay for the AI model separately · interface in Russian' },
    site: same('https://lotsman.work/'), siteLang: 'ru',
    get: { mac: 'https://lotsman.work/#start', win: 'https://lotsman.work/#start' },
    call: {
      time: '10:55',
      fix: { ru: 'Протокол и письмо уже готовы', en: 'The minutes and the email are ready' },
      text: {
        ru: 'Берёт расшифровку у VoiceGrep и раскладывает разговор на решения, задачи и сроки. Письмо участникам готовит тоже он, а отправляете вы.',
        en: 'Takes the transcript from VoiceGrep and sorts the conversation into decisions, tasks and dates. It drafts the email to everyone too, and you send it.',
      },
    },
  },
  walkship: {
    name: 'Walkship', icon: 'walkship.webp', pad: true, category: 'DeveloperApplication', os: ['macOS', 'Android'],
    what: { ru: 'Голосовой помощник разработчика', en: 'Voice assistant for developers' },
    pain: { ru: 'Идея пришла, а ноутбук дома', en: 'Got an idea, but no laptop' },
    fix: { ru: 'Идею обсудили на прогулке. Код уже пишется', en: 'You talked it over on a walk. The code is underway' },
    text: {
      ru: 'Обсудите идею голосом с телефона: помощник знает код вашего проекта. Скажите «оформляй», и он составит задание, а Claude Code или Codex напишет код на вашем Mac. Когда всё готово, придёт уведомление.',
      en: 'Talk the idea through from your phone: the assistant knows your project’s code. Say “write it up” and it drafts the task, then Claude Code or Codex writes the code on your Mac. You get a notification when it’s done.',
    },
    terms: { ru: 'Mac и Android · бета, нужен Claude Code или Codex', en: 'Mac and Android · beta, needs Claude Code or Codex' },
    site: { ru: 'https://walkship.app/ru/', en: 'https://walkship.app/' },
    get: { mac: { ru: 'https://walkship.app/ru/#download', en: 'https://walkship.app/#download' } },
  },
  impagent: {
    name: 'ImpAgent Next', icon: 'impagent.svg', category: 'DeveloperApplication', os: ['macOS', 'Windows'], free: true,
    what: { ru: 'ИИ-помощник команды разработки', en: 'AI assistant for dev teams' },
    pain: { ru: 'На проверку задачи уйдёт полдня', en: 'Half a day to test one ticket' },
    fix: { ru: 'Дали ссылку на задачу. Получили, что сломано', en: 'Give it a ticket link. Get back what’s broken' },
    text: {
      ru: 'Изучит задачу из Jira, подготовит данные, пройдёт сценарии в браузере и покажет итог. Ещё разберёт упавшую сборку и поправит код. Прежде чем писать в Jira, спросит вас.',
      en: 'Reads the Jira ticket, prepares the data, runs the scenarios in a browser and shows the result. It also digs into failed builds and fixes code. Before writing to Jira, it asks you.',
    },
    terms: { ru: 'Mac, для Windows пробная версия · бесплатно, модель ИИ отдельно', en: 'Mac, early build for Windows · free, you pay for the AI model separately · interface in Russian' },
    // сайт описывает старый ImpAgent, поэтому вместо него страница выпусков. Windows лежит отдельным пробным выпуском
    news: gh('imp-agent-next', 'releases'), siteLang: 'ru',
    get: { mac: gh('imp-agent-next'), win: gh('imp-agent-next', 'releases/tag/v0.9.0-win') },
  },
  productrpg: {
    name: 'ProductRPG', icon: 'productrpg.svg', category: 'DeveloperApplication', os: ['macOS'], free: true,
    what: { ru: 'Проверка вашей программы', en: 'A check-up for your app' },
    pain: { ru: 'ИИ сказал «готово». Верить?', en: 'AI says “done”. Is it?' },
    fix: { ru: 'ИИ сказал «готово». Проверим', en: 'AI says “done”. Let’s check' },
    text: {
      ru: 'Проверяет, не утекут ли ключи, не пропадут ли данные, заметят ли тесты ошибку. На каждое «да» требует доказательство и говорит, что исправить первым. Продукт здесь герой: чем надёжнее, тем выше уровень.',
      en: 'Checks whether keys can leak, data can get lost and tests would notice a bug. It wants proof for every “yes” and tells you what to fix first. Your product is the hero here: the more reliable it is, the higher its level.',
    },
    terms: { ru: 'Mac · бесплатно, ранняя версия · нужен Claude Code, Codex или модель ИИ', en: 'Mac · free, early version · needs Claude Code, Codex or an AI model' },
    site: { ru: 'https://ilyabazhenov.github.io/product-rpg/', en: 'https://ilyabazhenov.github.io/product-rpg/en/' },
    get: { mac: gh('product-rpg', 'releases/latest/download/ProductRPG.dmg') }, winLater: true,
  },
  seatkey: {
    name: 'Seatkey', icon: 'seatkey.webp', pad: true, category: 'DeveloperApplication', os: ['macOS'],
    what: { ru: 'Доступ к ИИ по вашей подписке', en: 'AI access through your subscription' },
    pain: { ru: 'За ИИ просят платить второй раз', en: 'Asked to pay for AI twice' },
    fix: { ru: 'Одна подписка на все программы', en: 'One subscription for all your apps' },
    text: {
      ru: 'Obsidian, Raycast и другие программы просят отдельный платный ключ к ИИ. Seatkey отвечает им через подписку Claude Code, Codex или Cursor, которая у вас уже есть.',
      en: 'Obsidian, Raycast and other apps ask for a separate paid AI key. Seatkey answers them through the Claude Code, Codex or Cursor subscription you already have.',
    },
    terms: { ru: 'Mac · ключ по запросу', en: 'Mac · key on request · interface in Russian' },
    site: { ru: 'https://seatkey.dev/', en: 'https://seatkey.dev/en/' },
    get: { mac: { ru: 'https://seatkey.dev/#get', en: 'https://seatkey.dev/en/#get' } },
    getLabel: { ru: 'Попросить ключ', en: 'Ask for a key' },
  },
  yakor: {
    name: 'Yakor', icon: 'yakor.svg', category: 'UtilitiesApplication', os: ['macOS'], free: true,
    what: { ru: 'Сертификаты компании', en: 'Company certificates' },
    pain: { ru: 'Ошибка сертификата на рабочем сайте', en: 'Certificate error on a work site' },
    fix: { ru: 'Рабочие сайты снова открываются', en: 'Work sites open again' },
    text: {
      ru: 'Сайты компании и команды вроде npm install падают с ошибкой сертификата. Yakor находит, что сломалось, и чинит одной кнопкой: браузер, npm, Java и Python. Ставит только с вашего согласия, и всё можно отменить.',
      en: 'Company sites and commands like npm install fail with a certificate error. Yakor finds what broke and fixes it with one button: browser, npm, Java and Python. It installs only with your consent, and everything can be undone.',
    },
    terms: { ru: 'Mac · бесплатно', en: 'Mac · free' }, soon: true,
    site: { ru: 'https://yakor.dev/ru/', en: 'https://yakor.dev/' },
  },
  routekeeper: {
    name: 'Routekeeper', icon: 'routekeeper.webp', pad: true, category: 'UtilitiesApplication', os: ['macOS'],
    what: { ru: 'Прокси для отдельных программ', en: 'A proxy for the apps you choose' },
    pain: { ru: 'С прокси ломается всё остальное', en: 'The proxy breaks other apps' },
    fix: { ru: 'Прокси только там, где он нужен', en: 'A proxy only where you need it' },
    text: {
      ru: 'Решает за каждую программу, как ей выходить в интернет: через прокси, напрямую или никак. Если прокси пропал, программа останется без сети, а не пойдёт в обход. Незнакомую можно не пускать совсем.',
      en: 'Decides how each app reaches the internet: through the proxy, directly or not at all. If the proxy goes down, the app stays offline instead of slipping around it. You can keep unknown apps out entirely.',
    },
    terms: { ru: 'Mac · бета, по лицензии', en: 'Mac · beta, needs a licence' },
    site: { ru: 'https://getroutekeeper.app/', en: 'https://getroutekeeper.app/en/' },
    get: { mac: gh('routekeeper', 'releases/latest/download/Routekeeper.dmg') },
  },
  copyhome: {
    name: 'CopyHome', icon: 'copyhome.webp', pad: true, category: 'UtilitiesApplication', os: ['macOS'],
    what: { ru: 'Резервные копии сервера', en: 'Server backups' },
    pain: { ru: 'Сервер упал, а копии нет', en: 'The server died. No backup' },
    fix: { ru: 'Сервер упал. Копия у вас дома', en: 'The server died. Your copy is at home' },
    text: {
      ru: 'По расписанию скачивает с сервера базу данных и файлы на ваш Mac и проверяет, что каждая копия целая. Может зашифровать её и положить в облако. На сервер ничего ставить не нужно.',
      en: 'Downloads the database and files from your server to your Mac on a schedule and checks that every copy is intact. It can encrypt the copy and put it in the cloud. Nothing to install on the server.',
    },
    terms: { ru: 'Mac', en: 'Mac' },
    site: { ru: 'https://copyhome.app/', en: 'https://copyhome.app/en/' },
    get: { mac: gh('copyhome', 'releases/latest/download/CopyHome.dmg') },
  },
  hopkey: {
    name: 'Hopkey', icon: 'hopkey.webp', pad: true, category: 'UtilitiesApplication', os: ['macOS'], free: true,
    what: { ru: 'Быстрые действия с клавиатуры', en: 'Quick actions from the keyboard' },
    pain: { ru: 'Ради одной ссылки открываю три окна', en: 'Three windows to open one link' },
    fix: { ru: 'Дважды ⌘, и готово', en: 'Tap ⌘ twice, done' },
    text: {
      ru: 'Нажмите дважды правую клавишу ⌘, и откроется маленькое окно. В нём одной клавишей можно открыть задачу по номеру, вставить готовый ответ, найти то, что копировали вчера, или выключить микрофон.',
      en: 'Tap the right ⌘ key twice and a small window opens. There, one key opens a ticket by its number, pastes a ready answer, finds what you copied yesterday or mutes the microphone.',
    },
    terms: { ru: 'Mac · бесплатно', en: 'Mac · free' },
    site: { ru: 'https://ilyabazhenov.github.io/Hopkey/', en: 'https://ilyabazhenov.github.io/Hopkey/en/' },
    get: { mac: { ru: 'https://ilyabazhenov.github.io/Hopkey/#download', en: 'https://ilyabazhenov.github.io/Hopkey/en/#download' } },
  },
  sash: {
    name: 'Sash', icon: 'sash.svg', category: 'UtilitiesApplication', os: ['Android', 'macOS'], free: true,
    what: { ru: 'Mac на экране телефона', en: 'Your Mac on your phone screen' },
    pain: { ru: 'Файл на Mac, а я уже в дороге', en: 'The file’s on my Mac. I’m not' },
    fix: { ru: 'Mac дома. Его окна у вас в руке', en: 'The Mac is at home. Its windows are in your hand' },
    text: {
      ru: 'Показывает окна и рабочий стол Mac на телефоне или планшете с Android. Нажимайте пальцем, печатайте, копируйте текст в обе стороны. Работает дома и в дороге, без VPN и без аккаунта.',
      en: 'Shows your Mac’s windows and desktop on an Android phone or tablet. Tap, type and copy text both ways. Works at home and on the road, with no VPN and no account.',
    },
    terms: { ru: 'Android и Mac · бесплатно', en: 'Android and Mac · free' },
    site: { ru: 'https://usesash.app/#ru', en: 'https://usesash.app/#en' },
    get: { mac: gh('sash') },
  },
};

// Делим по тому, кому и где трудно, а не по технологии внутри программы.
export const GROUPS = [
  { id: 'day', name: { ru: 'Рабочий день', en: 'Workday' }, apps: ['owawidget', 'kelvin', 'voicegrep', 'lotsman'] },
  { id: 'code', name: { ru: 'Код с ИИ', en: 'Code with AI' }, wall: { ru: 'Для тех, кто пишет код с ИИ', en: 'For people who code with AI' }, apps: ['walkship', 'impagent', 'productrpg', 'seatkey'] },
  { id: 'mac', name: { ru: 'Компьютер', en: 'Computer' }, wall: { ru: 'Чтобы компьютер не мешал', en: 'So the computer stays out of the way' }, apps: ['yakor', 'routekeeper', 'copyhome', 'hopkey', 'sash'] },
];
export const ORDER = GROUPS.flatMap((g) => g.apps);
// программы, которые помогают на одном созвоне, по порядку
export const CALL = ['owawidget', 'kelvin', 'voicegrep', 'lotsman'];
