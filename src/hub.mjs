// Общая страница и страница ошибки. Тексты по языкам рядом: t({ ru, en }).
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { APPS, CALL, GROUPS, ORDER } from './apps.mjs';
import { scenes } from './scenes.mjs';

export const ORIGIN = 'https://websystems.pro';
const GITHUB = 'https://github.com/ilyabazhenov';
const WRITE = `${GITHUB}/websystems.pro/issues/new`;
const TOTAL = ORDER.length;
const COUNTER = `<!-- Cloudflare Web Analytics --><script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "255b5210902646ffb4c23b1423dbd870"}'></script><!-- End Cloudflare Web Analytics -->`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// короткие слова не остаются в конце строки; два прохода, потому что «и не в» делит пробелы между словами
const short = /(^|[\s«(>\u00a0])(в|к|с|у|и|а|о|на|не|по|из|за|от|до|или|что|вы) (?=\S)/gi;
const typo = (s) => s.replace(short, '$1$2\u00a0').replace(short, '$1$2\u00a0');

export function tools(lang) {
  const t = (s) => (typeof s === 'string' ? s : lang === 'ru' ? typo(s.ru) : s.en);
  const url = (u) => (typeof u === 'string' ? u : u[lang]);
  return { t, url };
}

const NUM = {
  ru: ['Одной', 'Двумя', 'Тремя', 'Четырьмя', 'Пятью', 'Шестью', 'Семью', 'Восемью', 'Девятью', 'Десятью', 'Одиннадцатью', 'Двенадцатью', 'Тринадцатью', 'Четырнадцатью', 'Пятнадцатью'],
  en: ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen'],
};
// что говорит строка под списком: messages[k], когда вычеркнуто k помех
export function counterTexts(lang) {
  const ru = lang === 'ru';
  const messages = [ru ? `Мешает ${TOTAL}. Вычеркните своё` : `${TOTAL} things in the way. Cross out yours`];
  for (let k = 1; k < TOTAL; k++) messages.push(ru ? `${NUM.ru[k - 1]} ${k > 1 ? 'помехами' : 'помехой'} меньше. Осталось ${TOTAL - k}` : `${NUM.en[k - 1]} ${k > 1 ? 'fewer' : 'less'} in the way. ${TOTAL - k} to go`);
  messages.push(ru ? 'Всё вычеркнуто. Хорошего дня!' : 'All crossed out. Have a good day!');
  return { messages, before: ru ? `Мешает ${TOTAL}` : `${TOTAL} things in the way`, sample: ru ? 'Вот так. Теперь вычеркните своё' : 'Like that. Now cross out yours' };
}

export function links(id, lang) {
  const a = APPS[id], { url } = tools(lang);
  const site = a.site && url(a.site);
  return { site, news: a.news, mac: a.get && url(a.get.mac), win: a.get?.win && url(a.get.win) };
}

function pageParts(lang, root) {
  const { t } = tools(lang);
  const art = scenes(t, root);
  // у старых иконок нет полей по сетке macOS, у новых есть: выравниваем видимый размер
  const appIcon = (id, size) => `<img class="app-ic"${APPS[id].pad ? ` style="padding:${(size * 0.045).toFixed(1)}px"` : ''} src="${root}assets/icons/${APPS[id].icon}" width="${size}" height="${size}" alt="">`;
  const terms = (id) => (APPS[id].soon ? `<b>${t({ ru: 'Скоро выйдет', en: 'Coming soon' })}</b> · ` : '') + t(APPS[id].terms);
  const go = (href, label, cls = '', attrs = '') => `<a class="go${cls}" href="${href}"${attrs}>${label}</a>`;

  function actions(id) {
    const a = APPS[id], l = links(id, lang);
    const hl = a.siteLang && a.siteLang !== lang ? ` hreflang="${a.siteLang}"` : '';
    const siteLabel = t({ ru: `Сайт ${a.name}`, en: `${a.name} site` });
    const second = l.site ? `<a href="${l.site}"${hl}>${siteLabel}</a>` : `<a href="${l.news}"${hl}>${t({ ru: 'Что нового', en: 'What’s new' })}</a>`;
    const label = t(a.getLabel ?? { ru: 'Скачать', en: 'Download' });
    if (!l.mac) return go(l.site, siteLabel, '', hl);
    // на телефоне программу для Mac не поставить: вместо файла главной становится ссылка на сайт
    const away = l.site && !a.getLabel && !a.os.includes('Android');
    const hide = away ? ' not-phone' : '';
    const site = (main) => `<a class="site${main}" href="${l.site}"${hl}>${siteLabel}</a>`;
    if (l.win === l.mac) return go(l.mac, label, hide) + site(away ? ' main-phone' : '');
    if (l.win) return go(l.mac, label, ` not-win${hide}`) + go(l.win, label, ` on-win${hide}`) + second;
    const none = a.winLater ? { ru: 'Версии для Windows пока нет', en: 'No Windows version yet' } : { ru: 'Не для Windows', en: 'Not for Windows' };
    return `${go(l.mac, label, ` not-win${hide}`)}${site(` main-win${away ? ' main-phone' : ''}`)}<span class="now on-win">${t(none)}</span>`;
  }
  const words = (id, over = {}) => {
    const a = APPS[id];
    return `<p class="who">${appIcon(id, 44)}<span><b>${a.name}</b><small>${t(over.what ?? a.what)}</small></span></p><h3>${t(over.fix ?? a.fix)}</h3><p class="ds">${t(over.text ?? a.text)}</p><p class="act">${actions(id)}</p><p class="terms">${terms(id)}</p>`;
  };
  const scene = (id, kind = 'main') => `<div class="art a-${id}" aria-hidden="true"><div>${art[kind][id]}</div></div>`;
  return { t, appIcon, words, scene };
}

const lower = (s) => (/^(ИИ|AI|Mac)/.test(s) ? s : s[0].toLowerCase() + s.slice(1));

function head({ lang, root, title, description, canonical, extra = '' }) {
  const fonts = lang === 'ru' ? ['cyrillic', 'latin'] : ['latin'];
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${description ? `<meta name="description" content="${esc(description)}">\n` : ''}${canonical ? `<link rel="canonical" href="${canonical}">\n` : ''}${extra}<meta name="color-scheme" content="light dark">
<link rel="icon" href="${root}favicon.ico" sizes="32x32">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${root}assets/apple-touch-icon.png">
${fonts.map((f) => `<link rel="preload" href="${root}assets/fonts/golos-text-${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${root}assets/tokens.css">
<link rel="stylesheet" href="${root}assets/site.css">
`;
}

const PERSON = { '@id': `${ORIGIN}/#person` };
function jsonLd(lang, page, title, description) {
  const { t, url } = tools(lang);
  const graph = [
    { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'websystems.pro', inLanguage: ['ru', 'en'], publisher: PERSON },
    { '@type': 'Person', ...PERSON, name: lang === 'ru' ? 'Илья Баженов' : 'Ilya Bazhenov', url: `${ORIGIN}/`, sameAs: [GITHUB] },
    { '@type': 'WebPage', '@id': `${page}#page`, url: page, name: title, description, inLanguage: lang, isPartOf: { '@id': `${ORIGIN}/#website` }, author: PERSON, mainEntity: { '@id': `${page}#apps` } },
    {
      '@type': 'ItemList', '@id': `${page}#apps`, numberOfItems: TOTAL,
      itemListElement: ORDER.map((id, i) => {
        const a = APPS[id];
        return {
          '@type': 'ListItem', position: i + 1,
          item: {
            '@type': 'SoftwareApplication', name: a.name, url: a.site ? url(a.site) : a.news, image: `${ORIGIN}/assets/icons/${a.icon}`,
            description: t(a.text).replace(/\u00a0/g, ' '), operatingSystem: a.os.join(', '), applicationCategory: a.category, author: PERSON,
            ...(a.free && !a.soon ? { offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } } : {}),
          },
        };
      }),
    },
  ];
  return `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1).replace(/</g, '\\u003c')}\n</script>\n`;
}

export const ADDRESS = { ru: `${ORIGIN}/`, en: `${ORIGIN}/en/` };
const alternates = [['ru', ADDRESS.ru], ['en', ADDRESS.en], ['x-default', ADDRESS.en]];

export function hub(lang) {
  const root = lang === 'ru' ? '' : '../';
  const { t, appIcon, words, scene } = pageParts(lang, root);
  const title = lang === 'ru' ? 'Программы для Mac и Windows: встречи, почта, код с ИИ — websystems.pro' : 'Apps for Mac and Windows: meetings, email, coding with AI — websystems.pro';
  const description = lang === 'ru'
    ? `${TOTAL} программ: календарь встреч, микрофон без шума, расшифровка звонков, ИИ-помощники, резервные копии. Вычеркните, что мешает, и увидите решение.`
    : `${TOTAL} apps: meeting calendar, noise-free microphone, call transcripts, AI assistants, server backups. Cross out what bugs you and see the fix.`;
  const page = ADDRESS[lang];
  // версия из содержимого: мессенджеры помнят картинку по адресу и без неё показывают старую
  const ogFile = lang === 'ru' ? 'og.png' : 'og-en.png';
  const ogVersion = createHash('sha256').update(readFileSync(new URL(`../assets/${ogFile}`, import.meta.url))).digest('hex').slice(0, 8);
  const ogImage = `${ORIGIN}/assets/${ogFile}?v=${ogVersion}`;
  const ogTitle = lang === 'ru' ? 'Вычеркните, что мешает' : 'Cross out what bugs you';
  const og = [['og:title', ogTitle], ['og:description', description], ['og:type', 'website'], ['og:url', page], ['og:site_name', 'websystems.pro'], ['og:locale', lang === 'ru' ? 'ru_RU' : 'en_US'], ['og:locale:alternate', lang === 'ru' ? 'en_US' : 'ru_RU'], ['og:image', ogImage], ['og:image:width', '1200'], ['og:image:height', '630'], ['og:image:alt', ogTitle]];
  const extra = `${alternates.map(([l, h]) => `<link rel="alternate" hreflang="${l}" href="${h}">`).join('\n')}\n${og.map(([p, c]) => `<meta property="${p}" content="${esc(c)}">`).join('\n')}\n<meta name="twitter:card" content="summary_large_image">\n`;

  const forWindows = ORDER.filter((id) => APPS[id].get?.win).map((id) => APPS[id].name);
  const row = (id) => `<li class="it c-${id}" id="${id}" data-id="${id}">
<button type="button" aria-expanded="false" aria-controls="s-${id}">${appIcon(id, 26)}<span class="t"><span class="xw"><span class="x">${t(APPS[id].pain)}</span></span><small>${APPS[id].name}<i> · ${lower(t(APPS[id].what))}</i></small></span></button>
<div class="sol" id="s-${id}"><div class="in"><div class="tx">${words(id)}</div>${scene(id)}</div></div>
</li>`;
  const plate = (id) => `<article class="pl c-${id}"><div class="tx">${words(id)}</div>${scene(id)}</article>`;
  const step = (id, i) => {
    const c = APPS[id].call;
    return `<article class="pl st2x c-${id}" style="--i:${i}"><div class="tx"><p class="when">${t({ ru: 'Понедельник', en: 'Monday' })}<span>${c.time}</span></p>${words(id, c)}</div>${scene(id, 'call')}</article>`;
  };
  const { messages, before, sample } = counterTexts(lang);

  return `${head({ lang, root, title, description, canonical: page, extra })}<script>document.documentElement.classList.add('js'); { const ua = navigator.userAgent, os = /Windows/.test(ua) ? 'win' : /Android|iPhone|iPod/.test(ua) ? 'phone' : ''; if (os) document.documentElement.classList.add(os); }</script>
${jsonLd(lang, page, title, description)}</head>
<body>
<main class="p">
<section class="split idle">
<div class="rest" aria-hidden="true"><i></i></div>
<header class="ph"><a class="brand" href="./"><img src="${root}assets/favicon.svg" width="34" height="34" alt="">websystems.pro</a><nav aria-label="${t({ ru: 'Язык и ссылки', en: 'Language and links' })}"><a href="${lang === 'ru' ? './' : '../'}" lang="ru" hreflang="ru"${lang === 'ru' ? ' aria-current="page"' : ''}>RU</a><a href="${lang === 'ru' ? 'en/' : './'}" lang="en" hreflang="en"${lang === 'en' ? ' aria-current="page"' : ''}>EN</a><a href="${GITHUB}">GitHub</a></nav></header>
<div class="lc">
<h1>${t({ ru: 'Вычеркните, что мешает', en: 'Cross out what bugs you' })}</h1>
<p class="lead"><span class="not-win">${t({ ru: `${TOTAL} программ для Mac, часть и для Windows.`, en: `${TOTAL} apps for Mac, some for Windows too.` })}</span><span class="on-win">${t({ ru: `Для Windows есть ${forWindows.join(' и ')}, остальные для Mac.`, en: `${forWindows.join(' and ')} run on Windows, the rest on Mac.` })}</span> ${t({ ru: 'Нажмите на помеху и увидите решение.', en: 'Pick one and see the fix.' })}</p>
${GROUPS.map((g) => `<div class="gp"><h2>${t(g.name)}</h2><ul>\n${g.apps.map(row).join('\n')}\n</ul></div>`).join('\n')}
<p class="cnt" aria-live="polite" data-messages="${esc(JSON.stringify(messages))}" data-before="${esc(before)}" data-sample="${esc(sample)}">${messages[0]}</p>
</div>
</section>
<section class="wide five" id="ecosystem">
<h2>${t({ ru: 'Один созвон от ссылки до протокола', en: 'One call, from the link to the minutes' })}</h2>
<p class="lead">${t({ ru: 'Как четыре программы помогают на одном созвоне. VoiceGrep может узнавать встречу из OWA Widget, Lotsman берёт у него расшифровку.', en: 'How four apps help on a single call. VoiceGrep can pick up the meeting from OWA Widget, and Lotsman takes the transcript from VoiceGrep.' })}</p>
<div class="deck2" role="region" aria-label="${t({ ru: 'Созвон по шагам', en: 'The call step by step' })}">
${CALL.map(step).join('\n')}
</div>
</section>
${GROUPS.filter((g) => g.wall).map((g) => `<section class="wide wall w-${g.id}">
<h2>${t(g.wall)}</h2>
<div class="gr" role="region" aria-label="${t(g.name)}">
${g.apps.map(plate).join('\n')}
</div>
</section>`).join('\n')}
<section class="wide me" id="contact"><div class="mec"><div><h2>${t({ ru: 'Что\u2011то сломалось или непонятно?', en: 'Something broken or unclear?' })}</h2><p>${t({ ru: 'Напишите, разберёмся. Программы делает Илья\u00a0Баженов.', en: 'Tell us and we’ll sort it out. The apps are made by Ilya\u00a0Bazhenov.' })}</p></div><p class="act"><a class="go" href="${WRITE}">${t({ ru: 'Написать на GitHub', en: 'Open an issue on GitHub' })}</a></p></div></section>
</main>
<script src="${root}assets/hub.js" defer></script>
${COUNTER}
</body>
</html>
`;
}

// GitHub Pages отдаёт её на любом адресе, поэтому пути абсолютные. Язык выбирает скрипт по началу адреса.
export function notFound() {
  const part = (lang) => {
    const { t, appIcon } = pageParts(lang, '/');
    return `<div lang="${lang}"${lang === 'en' ? ' hidden' : ''}>
<h1>${t({ ru: 'Такой страницы нет', en: 'This page doesn’t exist' })}</h1>
<p class="lead">${t({ ru: 'Ссылка устарела или в ней опечатка. Вот что есть на сайте.', en: 'The link may be out of date or have a typo. Here’s what is on the site.' })}</p>
<p class="act"><a class="go" href="${lang === 'ru' ? '/' : '/en/'}">${t({ ru: 'На главную', en: 'Back to home' })}</a></p>
<ul class="all">${ORDER.map((id) => `<li><a href="${lang === 'ru' ? '/' : '/en/'}#${id}">${appIcon(id, 40)}<span><b>${APPS[id].name}</b><small>${t(APPS[id].what)}</small></span></a></li>`).join('')}</ul>
</div>`;
  };
  return `${head({ lang: 'ru', root: '/', title: 'Страница не найдена — websystems.pro', extra: '<meta name="robots" content="noindex">\n' })}</head>
<body>
<main class="p lost wide">
<header class="ph"><a class="brand" href="/"><img src="/assets/favicon.svg" width="34" height="34" alt="">websystems.pro</a><nav><a href="/" lang="ru" hreflang="ru">RU</a><a href="/en/" lang="en" hreflang="en">EN</a><a href="${GITHUB}">GitHub</a></nav></header>
${part('ru')}
${part('en')}
</main>
<script>
if (/^\\/en(\\/|$)/.test(location.pathname)) {
  document.documentElement.lang = 'en';
  document.title = 'Page not found — websystems.pro';
  document.querySelector('main > [lang=ru]').hidden = true;
  document.querySelector('main > [lang=en]').hidden = false;
}
</script>
${COUNTER}
</body>
</html>
`;
}

export function sitemap() {
  const url = (l) => `  <url>\n    <loc>${ADDRESS[l]}</loc>\n${alternates.map(([h, a]) => `    <xhtml:link rel="alternate" hreflang="${h}" href="${a}"/>`).join('\n')}\n  </url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${url('ru')}\n${url('en')}\n</urlset>\n`;
}
