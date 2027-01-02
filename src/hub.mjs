// Общая страница и страница ошибки. Тексты по языкам рядом: t({ ru, en }).
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { APPS, GROUPS, ORDER, STORY } from './apps.mjs';
import { icon } from './icons.mjs';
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

// сайт программы, а пока его нет, страница выпусков
export const address = (id, lang) => (APPS[id].site ? tools(lang).url(APPS[id].site) : APPS[id].news);

// у старых иконок нет полей по сетке macOS, у новых есть: выравниваем видимый размер
const appIcon = (id, size, root) => `<img class="app-ic"${APPS[id].pad ? ` style="padding:${(size * 0.045).toFixed(1)}px"` : ''} src="${root}assets/icons/${APPS[id].icon}" width="${size}" height="${size}" alt="">`;

const and = (names, lang) => new Intl.ListFormat(lang).format(names);
// «Все для Mac. Для Windows есть …, готовятся …»: список собирается из os и winSoon
export function systems(lang) {
  const names = (test) => ORDER.filter((id) => test(APPS[id])).map((id) => APPS[id].name.replace(/ /g, '\u00a0'));
  const win = names((a) => a.os.includes('Windows')), soon = names((a) => a.winSoon);
  if (lang === 'ru') return typo(`Все для Mac. Для\u00a0Windows есть ${and(win, lang)}${soon.length ? `, ${soon.length > 1 ? 'готовятся' : 'готовится'} ${and(soon, lang)}` : ''}.`);
  return `All of them run on Mac. ${and(win, lang)} also run${win.length > 1 ? '' : 's'} on Windows${soon.length ? `, with ${and(soon, lang)} on the way` : ''}.`;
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

// Программы ставят на компьютер, а ссылку часто открывают на телефоне: даём переслать её себе.
// Кнопку видно только там, где нет мыши. Если браузер не умеет «Поделиться» (окна внутри приложений), копируем ссылку,
// а если и это нельзя, показываем адрес, чтобы его выделили. AbortError: человек сам закрыл меню; InvalidStateError: меню уже открыто.
// Пустой touchstart нужен Safari на iPhone: без него плитки не отзываются на касание (:active).
const SEND = `<script>
(() => {
  document.addEventListener('touchstart', () => {}, { passive: true });
  const box = document.querySelector('.send'), [button, status] = box.children, { url, done } = box.dataset;
  box.hidden = !matchMedia('(hover: none) and (pointer: coarse)').matches;
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); status.textContent = done; } catch { status.textContent = url; }
  };
  button.addEventListener('click', () => {
    if (!navigator.share) return copy();
    navigator.share({ title: 'websystems.pro', url }).catch((e) => /^(Abort|InvalidState)Error$/.test(e.name) || copy());
  });
})();
</script>`;

export function hub(lang) {
  const root = lang === 'ru' ? '' : '../';
  const { t } = tools(lang);
  const art = scenes(t, root);
  const title = lang === 'ru' ? 'Программы для Mac и Windows: встречи, почта, код с ИИ — websystems.pro' : 'Apps for Mac and Windows: meetings, email, coding with AI — websystems.pro';
  const description = lang === 'ru'
    ? `${TOTAL} программ: календарь встреч, микрофон без шума, расшифровка звонков, ИИ-помощники, резервные копии. Все для Mac, часть и для Windows.`
    : `${TOTAL} apps: meeting calendar, noise-free microphone, call transcripts, AI assistants, server backups. All for Mac, some for Windows too.`;
  const page = ADDRESS[lang];
  // версия из содержимого: мессенджеры помнят картинку по адресу и без неё показывают старую
  const ogFile = lang === 'ru' ? 'og.png' : 'og-en.png';
  const ogVersion = createHash('sha256').update(readFileSync(new URL(`../assets/${ogFile}`, import.meta.url))).digest('hex').slice(0, 8);
  const ogImage = `${ORIGIN}/assets/${ogFile}?v=${ogVersion}`;
  const slogan = t({ ru: 'Пусть работе ничего не мешает', en: 'Let nothing get in the way of work' });
  const ogTitle = slogan.replace(/\u00a0/g, ' ');
  const og = [['og:title', ogTitle], ['og:description', description], ['og:type', 'website'], ['og:url', page], ['og:site_name', 'websystems.pro'], ['og:locale', lang === 'ru' ? 'ru_RU' : 'en_US'], ['og:locale:alternate', lang === 'ru' ? 'en_US' : 'ru_RU'], ['og:image', ogImage], ['og:image:width', '1200'], ['og:image:height', '630'], ['og:image:alt', ogTitle]];
  const extra = `${alternates.map(([l, h]) => `<link rel="alternate" hreflang="${l}" href="${h}">`).join('\n')}\n${og.map(([p, c]) => `<meta property="${p}" content="${esc(c)}">`).join('\n')}\n<meta name="twitter:card" content="summary_large_image">\n`;

  const link = (id) => `href="${address(id, lang)}"${APPS[id].siteLang && APPS[id].siteLang !== lang ? ` hreflang="${APPS[id].siteLang}"` : ''}`;
  // программа только на другом языке: говорим до перехода
  const only = (a) => (a.ui && a.ui !== lang ? t({ ru: ', интерфейс на\u00a0английском', en: ', Russian\u00a0interface' }) : '');
  const big = (a, id) => `<div class="who">${appIcon(id, 44, root)}<div><b>${a.name}</b><small>${t(a.what)}${only(a)}<span class="os"><i> · </i>${a.winTrial ? t({ ru: 'Mac, Windows\u00a0(пробная)', en: 'Mac, Windows\u00a0(early\u00a0build)' }) : t({ ru: 'Mac и\u00a0Windows', en: 'Mac and\u00a0Windows' })}</span></small></div></div><h3>${t(a.fix)}</h3><p class="ds">${t(a.hero.text)}</p><div class="foot"><span class="to">${t(a.hero.button)}${icon('out')}</span><span class="pay"><b>${t({ ru: 'Бесплатно', en: 'Free' })}</b>, ${t({ ru: 'модель ИИ оплачивается отдельно', en: 'you pay for the AI model separately' })}</span></div>`;
  const small = (a, id) => {
    const pay = [a.soon && t({ ru: 'Скоро', en: 'Coming soon' }), a.free && t({ ru: 'Бесплатно', en: 'Free' }), a.note && t(a.note)].filter(Boolean).map((x, i) => (i ? lower(x) : x)).join(', ');
    return `<div class="cap">${appIcon(id, 40, root)}<div><h3>${t(a.fix)}</h3><p class="what"><b>${a.name}</b> ${lower(t(a.what))}${only(a)}</p><div class="foot"><span class="to">${t({ ru: 'Сайт', en: 'Site' })}${icon('out')}</span>${pay && `<span class="pay">${pay}</span>`}</div></div></div>`;
  };
  const tile = (id) => {
    const a = APPS[id];
    return `<li class="tile ${a.size} c-${id}" id="${id}"><a ${link(id)}><div class="art a-${id}" aria-hidden="true">${art[id]}</div>${a.hero ? big(a, id) : small(a, id)}</a></li>`;
  };
  const step = (s) => {
    const label = `<small>${t(s.label)}</small>`, quote = s.mark ? `<mark>${t(s.quote)}</mark>` : t(s.quote);
    return `<li><time datetime="${s.time.padStart(5, '0')}">${s.time}</time><h3>${t(s.head)}</h3><p class="by"><a ${link(s.id)}>${appIcon(s.id, 24, root)}${APPS[s.id].name}${icon('out')}</a></p><p class="ds">${t(s.text)}</p><p class="q${s.task ? ' task' : ''}">${s.task ? `<span class="bx"></span><span>${quote}${label}</span>` : `${label}<span>${quote}</span>`}</p></li>`;
  };

  return `${head({ lang, root, title, description, canonical: page, extra })}${jsonLd(lang, page, title, description)}</head>
<body>
<main>
<div class="wide">
<header class="ph"><a class="brand" href="./"><img src="${root}assets/favicon.svg" width="34" height="34" alt="">websystems.pro</a><nav aria-label="${t({ ru: 'Язык и ссылки', en: 'Language and links' })}"><a href="${lang === 'ru' ? './' : '../'}" lang="ru" hreflang="ru"${lang === 'ru' ? ' aria-current="page"' : ''}>RU</a><a href="${lang === 'ru' ? 'en/' : './'}" lang="en" hreflang="en"${lang === 'en' ? ' aria-current="page"' : ''}>EN</a><a href="${GITHUB}">GitHub</a></nav></header>
<h1>${slogan}</h1>
<p class="lead">${t({ ru: `${TOTAL} программ для созвонов, кода с ИИ и порядка в компьютере.`, en: `${TOTAL} apps for meetings, coding with AI and a tidy computer.` })} <span>${systems(lang)}</span></p>
<div class="send" data-url="${page}" data-done="${t({ ru: 'Ссылка скопирована', en: 'Link copied' })}" hidden><button type="button">${icon('share')}${t({ ru: 'Отправить ссылку себе', en: 'Send yourself the link' })}</button><span role="status"></span></div>
${SEND}
<nav class="topics" aria-label="${t({ ru: 'Темы', en: 'Topics' })}">${GROUPS.map((g) => `<a href="#${g.id}">${t(g.name)}</a>`).join('')}</nav>
</div>
${GROUPS.map((g) => `<section class="wide set${g.flip ? ' flip' : ''}" id="${g.id}">
<h2>${t(g.name)}</h2>
<ul class="mosaic">
${g.apps.map(tile).join('\n')}
</ul>
</section>`).join('\n')}
<section class="wide story" id="ecosystem"><div class="stp">
<h2>${t({ ru: 'Один созвон, четыре программы', en: 'One call, four apps' })}</h2>
<p class="lead">${t({ ru: 'У каждой своё дело, а вместе они доводят разговор до протокола.', en: 'Each does its own job, and together they turn the conversation into minutes.' })}</p>
<ol>
${STORY.map(step).join('\n')}
</ol>
</div></section>
<section class="wide me" id="contact"><div class="mec"><div><h2>${t({ ru: 'Что\u2011то сломалось или непонятно?', en: 'Something broken or unclear?' })}</h2><p>${t({ ru: 'Напишите, разберёмся. Программы делает Илья\u00a0Баженов.', en: 'Tell us and we’ll sort it out. The apps are made by Ilya\u00a0Bazhenov.' })}</p></div><p class="act"><a href="${WRITE}">${t({ ru: 'Написать на GitHub', en: 'Open an issue on GitHub' })}</a></p></div></section>
</main>
${COUNTER}
</body>
</html>
`;
}

// GitHub Pages отдаёт её на любом адресе, поэтому пути абсолютные. Язык выбирает скрипт по началу адреса.
export function notFound() {
  const part = (lang) => {
    const { t } = tools(lang);
    return `<div lang="${lang}"${lang === 'en' ? ' hidden' : ''}>
<h1>${t({ ru: 'Такой страницы нет', en: 'This page doesn’t exist' })}</h1>
<p class="lead">${t({ ru: 'Ссылка устарела или в ней опечатка. Вот что есть на сайте.', en: 'The link may be out of date or have a typo. Here’s what is on the site.' })}</p>
<p class="act"><a href="${lang === 'ru' ? '/' : '/en/'}">${t({ ru: 'На главную', en: 'Back to home' })}</a></p>
<ul class="all">${ORDER.map((id) => `<li><a href="${lang === 'ru' ? '/' : '/en/'}#${id}">${appIcon(id, 40, '/')}<span><b>${APPS[id].name}</b><small>${t(APPS[id].what)}</small></span></a></li>`).join('')}</ul>
</div>`;
  };
  return `${head({ lang: 'ru', root: '/', title: 'Страница не найдена — websystems.pro', extra: '<meta name="robots" content="noindex">\n' })}</head>
<body>
<main class="lost wide">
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
