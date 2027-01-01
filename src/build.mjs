// npm run build: собирает страницы прямо в корень репозитория, его отдаёт GitHub Pages.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { hub, notFound, sitemap } from './hub.mjs';

export const ROOT = new URL('../', import.meta.url);
export const pages = () => ({ 'index.html': hub('ru'), 'en/index.html': hub('en'), '404.html': notFound(), 'sitemap.xml': sitemap() });

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const [path, content] of Object.entries(pages())) {
    writeFileSync(new URL(path, ROOT), content);
    console.log(path, `${Math.round(Buffer.byteLength(content) / 1024)} КБ`);
  }
}
