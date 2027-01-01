import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { pages, ROOT } from '../src/build.mjs';
import { APPS, CALL, GROUPS, ORDER } from '../src/apps.mjs';
import { ADDRESS, counterTexts } from '../src/hub.mjs';

const read = (path) => readFileSync(new URL(path, ROOT), 'utf8');
const built = pages();
const HTML = ['index.html', 'en/index.html', '404.html'];
const text = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ');

test('готовые страницы совпадают со сборкой (иначе npm run build)', () => {
  for (const [path, content] of Object.entries(built)) assert.ok(read(path) === content, `${path} отстал от src/`);
});

test('у каждой строки есть оба языка', () => {
  const walk = (value, path) => {
    if (!value || typeof value !== 'object') return;
    if ('ru' in value || 'en' in value) {
      for (const lang of ['ru', 'en']) assert.ok(value[lang]?.trim(), `${path}: нет ${lang}`);
      return;
    }
    for (const [key, v] of Object.entries(value)) walk(v, `${path}.${key}`);
  };
  walk(APPS, 'APPS');
  walk(GROUPS, 'GROUPS');
  for (const path of HTML) assert.doesNotMatch(built[path], /undefined|\[object|NaN/, path);
});

test('на английской странице нет кириллицы', () => {
  assert.deepEqual(built['en/index.html'].match(/[а-яё]+/gi) ?? [], []);
});

test('каждая программа стоит ровно в одной группе и целиком описана', () => {
  assert.deepEqual([...ORDER].sort(), Object.keys(APPS).sort());
  const css = read('assets/site.css');
  for (const id of ORDER) {
    const a = APPS[id];
    assert.match(css, new RegExp(`\\.c-${id} \\{`), `${id}: нет цветов в site.css`);
    assert.ok(a.site || a.news, `${id}: некуда вести`);
    for (const lang of ['ru', 'en']) assert.ok(a.pain[lang].length <= 36, `${id}.pain.${lang} не влезет в строку`);
  }
  for (const id of CALL) assert.ok(APPS[id].call?.time, `${id}: нет времени в истории созвона`);
});

test('счётчик знает слова для любого числа помех', () => {
  for (const lang of ['ru', 'en']) {
    const { messages } = counterTexts(lang);
    assert.equal(messages.length, ORDER.length + 1);
    for (const m of messages) assert.doesNotMatch(m, /undefined/);
  }
});

test('внутренние ссылки, картинки и якоря существуют', () => {
  for (const path of HTML) {
    const html = built[path], base = new URL(path === '404.html' ? '.' : path, ROOT);
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(ids.length, new Set(ids).size, `${path}: повторяются id`);
    for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^https?:/.test(ref)) continue;
      const [file, hash] = ref.split('#');
      const target = file.startsWith('/') ? new URL(`.${file}`, ROOT) : new URL(file, base);
      const page = target.href.endsWith('/') ? new URL('index.html', target) : target;
      assert.ok(existsSync(page), `${path}: нет ${ref}`);
      if (hash) assert.match(readFileSync(page, 'utf8'), new RegExp(` id="${hash}"`), `${path}: нет якоря ${ref}`);
    }
    for (const [, id] of html.matchAll(/aria-controls="([^"]+)"/g)) assert.ok(ids.includes(id), `${path}: aria-controls ${id}`);
  }
  for (const [, ref] of read('assets/site.css').matchAll(/url\(([^)"]+)\)/g)) assert.ok(existsSync(new URL(`assets/${ref}`, ROOT)), `site.css: нет ${ref}`);
});

test('прежние якоря остались', () => {
  for (const id of ['owawidget', 'voicegrep', 'impagent', 'walkship', 'hopkey', 'seatkey', 'copyhome', 'sash', 'routekeeper', 'ecosystem', 'contact']) {
    for (const path of ['index.html', 'en/index.html']) assert.ok(built[path].includes(` id="${id}"`), `${path}: нет #${id}`);
  }
});

test('на странице нет номеров версий и слов, от которых отказались', () => {
  for (const path of HTML) {
    const t = text(built[path]);
    assert.doesNotMatch(t, /\bv\d|\d+\.\d+\.\d+/i, path);
    assert.doesNotMatch(t, /(^|[^а-яё])банк|мессенджер/i, path);
  }
});

test('JSON-LD разбирается и описывает все программы', () => {
  for (const path of ['index.html', 'en/index.html']) {
    const data = JSON.parse(built[path].match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const list = data['@graph'].find((x) => x['@type'] === 'ItemList');
    assert.deepEqual(list.itemListElement.map((x) => x.item.name), ORDER.map((id) => APPS[id].name));
    for (const { item } of list.itemListElement) assert.match(item.url, /^https:/);
  }
});

test('canonical, языковые версии и карта сайта совпадают', () => {
  const locs = [...built['sitemap.xml'].matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locs, Object.values(ADDRESS));
  for (const [lang, path] of [['ru', 'index.html'], ['en', 'en/index.html']]) {
    assert.ok(built[path].includes(`<link rel="canonical" href="${ADDRESS[lang]}">`));
    for (const l of ['ru', 'en']) assert.ok(built[path].includes(`hreflang="${l}" href="${ADDRESS[l]}"`));
  }
});

test('в assets нет лишних файлов', () => {
  const used = HTML.map((p) => built[p]).join('') + read('assets/site.css');
  for (const dir of ['icons', 'scenes', 'fonts']) {
    for (const file of readdirSync(new URL(`assets/${dir}/`, ROOT)).filter((f) => !f.startsWith('.'))) assert.ok(used.includes(file), `assets/${dir}/${file} не используется`);
  }
});

const kit = `${homedir()}/Projects/lotsman-ui/src/tokens.css`;
test('tokens.css не правили на месте', { skip: !existsSync(kit) && 'lotsman-ui нет на этом компьютере' }, () => {
  assert.ok(read('assets/tokens.css') === readFileSync(kit, 'utf8'), 'скопируйте tokens.css из lotsman-ui заново');
});
