// npm run check:links: открывает все внешние адреса страниц. Отдельно от npm test, потому что нужен интернет.
import { hub } from '../src/hub.mjs';
import { APPS } from '../src/apps.mjs';

const found = new Map();
for (const lang of ['ru', 'en']) for (const [, url] of hub(lang).matchAll(/<a [^>]*href="(https:[^"]+)"/g)) found.set(url, [...(found.get(url) ?? []), lang]);
// сайт на двух языках должен отвечать языком страницы; usesash.app переключает язык скриптом
const expected = new Map(Object.values(APPS).filter((a) => a.site && !a.siteLang).flatMap((a) => Object.entries(a.site).map(([lang, url]) => [url, lang])));

const results = await Promise.all([...found.keys()].map(async (url) => {
  const [address, hash] = url.split('#');
  try {
    const res = await fetch(address, { signal: AbortSignal.timeout(25_000), headers: { 'user-agent': 'Mozilla/5.0 link-check' } });
    const html = (res.headers.get('content-type') ?? '').includes('text/html') ? await res.text() : (await res.body?.cancel(), '');
    if (!res.ok) return [url, `ответ ${res.status}`];
    const lang = html.match(/<html[^>]*\blang="([a-z]+)/i)?.[1];
    if (/^(ru|en)$/.test(hash ?? '')) return [url];
    if (expected.has(url) && lang !== expected.get(url)) return [url, `язык ${lang}, ждали ${expected.get(url)}`];
    if (hash && !html.includes(`id="${hash}"`)) return [url, `нет якоря #${hash}`];
    return [url];
  } catch (error) {
    return [url, error.message];
  }
}));
// пробный выпуск для Windows привязан к метке: вышел новый, значит ссылка ведёт на старый
const pinned = APPS.impagent.get.win.split('/').pop();
const releases = await fetch('https://api.github.com/repos/ilyabazhenov/imp-agent-next/releases', { signal: AbortSignal.timeout(25_000) }).then((r) => (r.ok ? r.json() : null), () => null);
const newest = releases?.find((r) => r.assets.some((a) => a.name.endsWith('.exe')))?.tag_name;
if (newest !== pinned) results.push([APPS.impagent.get.win, newest ? `вышел новый выпуск ${newest}` : 'не удалось узнать последний выпуск']);
const bad = results.filter(([, why]) => why);
for (const [url, why] of bad) console.error(`✗ ${url}: ${why}`);
console.log(`проверено ${results.length}, не открылось ${bad.length}`);
process.exitCode = bad.length ? 1 : 0;
