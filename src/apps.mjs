// Единственный источник правды о программах. Новая программа: запись здесь, место в GROUPS, сценка в scenes.mjs,
// цвет .c-<id> в assets/site.css, иконка в assets/icons/. Затем npm run build и npm test.
//
// icon      файл иконки; pad: true, если в самой иконке нет полей по сетке macOS
// size      место в ряду из 12 колонок: big 6 и два ряда, long 6, third 4, small 3. half: на телефоне встаёт по две в ряд
// what      что это, в двух-четырёх словах
// fix       заголовок плитки: что станет лучше
// text      объяснение для поисковиков; у больших плиток короткий текст в hero
// os        системы. Вышла версия для Windows, значит дописать 'Windows' и убрать winSoon: подзаголовок страницы соберётся сам
// winSoon   версия для Windows уже готовится; winTrial: вышла, но пока пробная
// free, soon, note  строка рядом с кнопкой: бесплатно, скоро, условие
// ui        язык программы, если он один на всех: гостю с другим языком пишем об этом в плитке
// site      сайт по языкам; siteLang: язык сайта, если он один на всех. Нет сайта, значит news: страница выпусков
const same = (url) => ({ ru: url, en: url });

export const APPS = {
  owawidget: {
    name: 'OWA Widget', size: 'long', icon: 'owawidget.svg', category: 'BusinessApplication', os: ['macOS'], free: true, winSoon: true,
    what: { ru: 'Календарь и рабочая почта', en: 'Calendar and work email' },
    fix: { ru: 'Созвон через две минуты. Ссылка уже здесь', en: 'The call is in two minutes. Here’s the link' },
    text: {
      ru: 'Показывает встречи рядом с часами и сам находит ссылку на Zoom, Teams или Meet. Там же отвечаете на приглашения, подбираете время, когда свободны все, и читаете рабочую почту.',
      en: 'Shows your meetings next to the clock and finds the Zoom, Teams or Meet link for you. You can also answer invitations, find a time when everyone is free and read your work email.',
    },
    site: { ru: 'https://ilyabazhenov.github.io/mac-owa-widget/ru/', en: 'https://ilyabazhenov.github.io/mac-owa-widget/' },
  },
  kelvin: {
    name: 'Kelvin', size: 'small half', icon: 'kelvin.webp', category: 'UtilitiesApplication', os: ['macOS'], free: true, ui: 'en',
    what: { ru: 'Микрофон без шума', en: 'Noise-free microphone' },
    fix: { ru: 'Слышно вас, а не офис', en: 'They hear you, not the office' },
    text: {
      ru: 'Убирает из звонка шум вокруг, а голос делает теплее и ближе. Один раз выберите Kelvin вместо обычного микрофона в Zoom, Meet или Teams.',
      en: 'Takes the noise around you out of the call and makes your voice warmer and closer. Pick Kelvin once instead of your usual microphone in Zoom, Meet or Teams.',
    },
    site: same('https://kelvinmic.app/'), siteLang: 'en',
  },
  voicegrep: {
    name: 'VoiceGrep', size: 'small half', icon: 'voicegrep.svg', category: 'BusinessApplication', os: ['macOS'], free: true, winSoon: true, ui: 'ru',
    note: { ru: 'Ключ по запросу', en: 'Key on request' },
    what: { ru: 'Запись и расшифровка звонков', en: 'Call recording and transcripts' },
    fix: { ru: 'Весь созвон текстом: кто и что сказал', en: 'The whole call as text: who said what' },
    text: {
      ru: 'Сам записывает созвон и превращает его в текст: видно, кто и что сказал. Потом спросите, что обещала Аня, и он найдёт это место в прошлых встречах. Расшифровка идёт на вашем Mac, а не в облаке.',
      en: 'Records the call by itself and turns it into text, so you can see who said what. Later, ask what Anna promised and it finds the moment in past meetings. Transcription runs on your Mac, not in the cloud.',
    },
    site: { ru: 'https://voicegrep.com/ru/', en: 'https://voicegrep.com/' },
  },
  lotsman: {
    name: 'Lotsman', size: 'big', icon: 'lotsman.svg', category: 'BusinessApplication', os: ['macOS', 'Windows'], free: true, ui: 'ru',
    what: { ru: 'ИИ-помощник руководителя', en: 'AI assistant for managers' },
    fix: { ru: '«Где мы по проекту?» Ответ уже собран', en: '“Where are we on this?” The answer is ready' },
    text: {
      ru: 'Видит ваши встречи, почту, чаты, Jira и файлы, которые вы подключили. Спросите обычными словами: он найдёт ответ, посчитает и соберёт отчёт, таблицу, слайды или письмо. Отправляете его вы.',
      en: 'Sees the meetings, mail, chats, Jira and files you have connected. Ask in plain words: it finds the answer, does the maths and puts together a report, a spreadsheet, slides or an email. You are the one who sends it.',
    },
    hero: {
      text: {
        ru: 'Видит встречи, почту, чаты и Jira, которые вы подключили. Найдёт ответ, соберёт отчёт или письмо. Отправляете вы.',
        en: 'Sees the meetings, mail, chats and Jira you have connected. Finds the answer, puts together a report or an email. You send it.',
      },
      button: { ru: 'Сайт Lotsman', en: 'Lotsman site' },
    },
    site: same('https://lotsman.work/'), siteLang: 'ru',
  },
  walkship: {
    name: 'Walkship', size: 'small half', icon: 'walkship.webp', pad: true, category: 'DeveloperApplication', os: ['macOS', 'Android'],
    note: { ru: 'Бета', en: 'Beta' },
    what: { ru: 'Код голосом с Android', en: 'Coding by voice from Android' },
    fix: { ru: 'Вы гуляете. Код\u00a0пишется', en: 'You walk. The\u00a0code gets written' },
    text: {
      ru: 'Обсудите идею голосом с телефона: помощник знает код вашего проекта. Скажите «оформляй», и он составит задание, а Claude Code или Codex напишет код на вашем Mac. Когда всё готово, придёт уведомление.',
      en: 'Talk the idea through from your phone: the assistant knows your project’s code. Say “write it up” and it drafts the task, then Claude Code or Codex writes the code on your Mac. You get a notification when it’s done.',
    },
    site: { ru: 'https://walkship.app/ru/', en: 'https://walkship.app/' },
  },
  impagent: {
    name: 'ImpAgent Next', size: 'big', icon: 'impagent.svg', category: 'DeveloperApplication', os: ['macOS', 'Windows'], free: true, winTrial: true, ui: 'ru',
    what: { ru: 'ИИ-помощник команды разработки', en: 'AI assistant for dev teams' },
    fix: { ru: 'Дайте ссылку на задачу. Он\u00a0найдёт, что сломано', en: 'Give it a ticket link. It\u00a0finds what’s broken' },
    text: {
      ru: 'Изучит задачу из Jira, подготовит данные, пройдёт сценарии в браузере и покажет итог. Ещё разберёт упавшую сборку и поправит код. Прежде чем писать в Jira, спросит вас.',
      en: 'Reads the Jira ticket, prepares the data, runs the scenarios in a browser and shows the result. It also digs into failed builds and fixes code. Before writing to Jira, it asks you.',
    },
    hero: {
      text: {
        ru: 'Изучит задачу из Jira, пройдёт сценарии в браузере и покажет итог. Прежде чем писать в Jira, спросит вас.',
        en: 'Reads the Jira ticket, runs the scenarios in a browser and shows the result. Before writing to Jira, it asks you.',
      },
      button: { ru: 'Страница на GitHub', en: 'GitHub page' },
    },
    // сайт описывает старый ImpAgent, поэтому вместо него страница выпусков: там же пробный выпуск для Windows
    news: 'https://github.com/ilyabazhenov/imp-agent-next/releases', siteLang: 'ru',
  },
  productrpg: {
    name: 'ProductRPG', size: 'small half', icon: 'productrpg.svg', category: 'DeveloperApplication', os: ['macOS'], free: true,
    note: { ru: 'Ранняя версия', en: 'Early version' },
    what: { ru: 'Проверка вашей программы', en: 'A check-up for your app' },
    fix: { ru: 'ИИ сказал «готово». Проверим', en: 'AI says “done”. Let’s check' },
    text: {
      ru: 'Проверяет, не утекут ли ключи, не пропадут ли данные, заметят ли тесты ошибку. На каждое «да» требует доказательство и говорит, что исправить первым. Продукт здесь герой: чем надёжнее, тем выше уровень.',
      en: 'Checks whether keys can leak, data can get lost and tests would notice a bug. It wants proof for every “yes” and tells you what to fix first. Your product is the hero here: the more reliable it is, the higher its level.',
    },
    site: { ru: 'https://ilyabazhenov.github.io/product-rpg/', en: 'https://ilyabazhenov.github.io/product-rpg/en/' },
  },
  seatkey: {
    name: 'Seatkey', size: 'long', icon: 'seatkey.webp', pad: true, category: 'DeveloperApplication', os: ['macOS'], ui: 'ru',
    note: { ru: 'Ключ по запросу', en: 'Key on request' },
    what: { ru: 'Доступ к ИИ по вашей подписке', en: 'AI access through your subscription' },
    fix: { ru: 'За ИИ не нужно платить дважды', en: 'No need to pay for AI twice' },
    text: {
      ru: 'Obsidian, Raycast и другие программы просят отдельный платный ключ к ИИ. Seatkey отвечает им через подписку Claude Code, Codex или Cursor, которая у вас уже есть.',
      en: 'Obsidian, Raycast and other apps ask for a separate paid AI key. Seatkey answers them through the Claude Code, Codex or Cursor subscription you already have.',
    },
    site: { ru: 'https://seatkey.dev/', en: 'https://seatkey.dev/en/' },
  },
  yakor: {
    name: 'Yakor', size: 'long', icon: 'yakor.svg', category: 'UtilitiesApplication', os: ['macOS'], free: true,
    what: { ru: 'Сертификаты компании', en: 'Company certificates' },
    fix: { ru: 'Рабочие сайты снова открываются', en: 'Work sites open again' },
    text: {
      ru: 'Сайты компании и команды вроде npm install падают с ошибкой сертификата. Yakor находит, что сломалось, и чинит одной кнопкой: браузер, npm, Java и Python. Ставит только с вашего согласия, и всё можно отменить.',
      en: 'Company sites and commands like npm install fail with a certificate error. Yakor finds what broke and fixes it with one button: browser, npm, Java and Python. It installs only with your consent, and everything can be undone.',
    },
    soon: true,
    site: { ru: 'https://yakor.dev/ru/', en: 'https://yakor.dev/' },
  },
  routekeeper: {
    name: 'Routekeeper', size: 'third half', icon: 'routekeeper.svg', category: 'UtilitiesApplication', os: ['macOS'],
    note: { ru: 'Бета, по лицензии', en: 'Beta, needs a licence' },
    what: { ru: 'Прокси для отдельных программ', en: 'A proxy for the apps you choose' },
    fix: { ru: 'Прокси только там, где он нужен', en: 'A proxy only where you need it' },
    text: {
      ru: 'Решает за каждую программу, как ей выходить в интернет: через прокси, напрямую или никак. Если прокси пропал, программа останется без сети, а не пойдёт в обход. Незнакомую можно не пускать совсем.',
      en: 'Decides how each app reaches the internet: through the proxy, directly or not at all. If the proxy goes down, the app stays offline instead of slipping around it. You can keep unknown apps out entirely.',
    },
    site: { ru: 'https://getroutekeeper.app/', en: 'https://getroutekeeper.app/en/' },
  },
  copyhome: {
    name: 'CopyHome', size: 'third', icon: 'copyhome.webp', pad: true, category: 'UtilitiesApplication', os: ['macOS'],
    what: { ru: 'Резервные копии сервера', en: 'Server backups' },
    fix: { ru: 'Сервер упал. Копия у вас дома', en: 'The server died. Your copy is at home' },
    text: {
      ru: 'По расписанию скачивает с сервера базу данных и файлы на ваш Mac и проверяет, что каждая копия целая. Может зашифровать её и положить в облако. На сервер ничего ставить не нужно.',
      en: 'Downloads the database and files from your server to your Mac on a schedule and checks that every copy is intact. It can encrypt the copy and put it in the cloud. Nothing to install on the server.',
    },
    site: { ru: 'https://copyhome.app/', en: 'https://copyhome.app/en/' },
  },
  hopkey: {
    name: 'Hopkey', size: 'third half', icon: 'hopkey.webp', pad: true, category: 'UtilitiesApplication', os: ['macOS'], free: true,
    what: { ru: 'Быстрые действия с клавиатуры', en: 'Quick actions from the keyboard' },
    fix: { ru: 'Дважды ⌘, и нужное под рукой', en: 'Tap ⌘ twice, and it’s all at hand' },
    text: {
      ru: 'Нажмите дважды правую клавишу ⌘, и откроется маленькое окно. В нём одной клавишей можно открыть задачу по номеру, вставить готовый ответ, найти то, что копировали вчера, или выключить микрофон.',
      en: 'Tap the right ⌘ key twice and a small window opens. There, one key opens a ticket by its number, pastes a ready answer, finds what you copied yesterday or mutes the microphone.',
    },
    site: { ru: 'https://ilyabazhenov.github.io/Hopkey/', en: 'https://ilyabazhenov.github.io/Hopkey/en/' },
  },
  sash: {
    name: 'Sash', size: 'long', icon: 'sash.svg', category: 'UtilitiesApplication', os: ['Android', 'macOS'], free: true,
    what: { ru: 'Mac на экране Android', en: 'Your Mac on an Android screen' },
    fix: { ru: 'Mac дома. Его окна у вас в руке', en: 'The Mac is at home. Its windows are in your hand' },
    text: {
      ru: 'Показывает окна и рабочий стол Mac на телефоне или планшете с Android. Нажимайте пальцем, печатайте, копируйте текст в обе стороны. Работает дома и в дороге, без VPN и без аккаунта.',
      en: 'Shows your Mac’s windows and desktop on an Android phone or tablet. Tap, type and copy text both ways. Works at home and on the road, with no VPN and no account.',
    },
    site: { ru: 'https://usesash.app/#ru', en: 'https://usesash.app/#en' },
  },
};

// Делим по тому, кому и где трудно, а не по технологии внутри программы. Если в группе есть большая плитка,
// она первая; flip ставит её в широком окне справа.
export const GROUPS = [
  { id: 'day', name: { ru: 'Рабочий день', en: 'Workday' }, apps: ['lotsman', 'owawidget', 'kelvin', 'voicegrep'] },
  { id: 'code', name: { ru: 'Код с ИИ', en: 'Code with AI' }, flip: true, apps: ['impagent', 'productrpg', 'walkship', 'seatkey'] },
  { id: 'mac', name: { ru: 'Порядок в компьютере', en: 'A tidy computer' }, apps: ['hopkey', 'routekeeper', 'copyhome', 'sash', 'yakor'] },
];
export const ORDER = GROUPS.flatMap((g) => g.apps);

// Один созвон по шагам: обещание Ани проходит через программы и повторяется в сценках VoiceGrep и Lotsman.
// quote: что видно на этом шаге, label: подпись к нему; mark: выделить маркером, task: показать задачей
export const STORY = [
  {
    id: 'owawidget', time: '9:58',
    head: { ru: 'Напомнил и дал ссылку', en: 'Reminds you, gives the link' },
    text: { ru: 'До созвона две минуты, ссылка уже у часов.', en: 'Two minutes to the call, and the link is right by the clock.' },
    label: { ru: 'Через 2 минуты', en: 'In 2 minutes' }, quote: { ru: 'Планёрка в\u00a0Zoom', en: 'Stand-up on\u00a0Zoom' },
  },
  {
    id: 'kelvin', time: '10:14',
    head: { ru: 'Убрал шум офиса', en: 'Cuts the office noise' },
    text: { ru: 'Слышно вас, а не клавиатуру и соседей.', en: 'They hear you, not the keyboard or the next desk.' },
    label: { ru: 'Вы', en: 'You' }, quote: { ru: 'Аня, когда будут тексты?', en: 'Anna, when’s the copy ready?' },
  },
  {
    id: 'voicegrep', time: '10:40',
    head: { ru: 'Записал разговор', en: 'Records the call' },
    text: { ru: 'Созвон стал текстом: видно, кто и что обещал.', en: 'The call is now text, so you can see who promised what.' },
    label: { ru: 'Аня', en: 'Anna' }, quote: { ru: 'Пришлю тексты к пятнице', en: 'I’ll send the copy by Friday' }, mark: true,
  },
  {
    id: 'lotsman', time: '10:55',
    head: { ru: 'Составил протокол', en: 'Writes the minutes' },
    text: { ru: 'Взял текст у VoiceGrep, выписал задачи и подготовил письмо. Отправляете вы.', en: 'Takes the text from VoiceGrep, lists the tasks and drafts the email. You send it.' },
    label: { ru: 'Аня, срок пятница', en: 'Anna, due Friday' }, quote: { ru: 'Тексты для сайта', en: 'Copy for the website' }, task: true,
  },
];
