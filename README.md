# websystems.pro

Сайт [websystems.pro](https://websystems.pro/): общая страница программ для Mac и Windows, на русском и английском.

Страницы собирает небольшой скрипт на Node без зависимостей. Готовые `index.html`, `en/index.html`, `404.html` и `sitemap.xml` лежат в репозитории, их отдаёт GitHub Pages из ветки `main`. **Руками их не правим**, правим `src/` и собираем:

```bash
npm run build        # собрать страницы
npm test             # проверить: сборка свежая, оба языка, ссылки и файлы на месте
npm run check:links  # открыть все внешние адреса, нужен интернет
npm run serve        # посмотреть на http://127.0.0.1:4173
```

- `src/apps.mjs`: программы, их тексты, системы и ссылки. Группы на странице тоже здесь.
- `src/scenes.mjs`: сценки. `src/hub.mjs`: сама страница, страница ошибки и карта сайта.
- `assets/site.css`, `assets/hub.js`: вид и список, который вычёркивают. `assets/tokens.css` скопирован из `lotsman-ui`, на месте не правим.

**Новая программа:** запись и место в группе в `src/apps.mjs`, сценка в `src/scenes.mjs`, цвета `.c-<имя>` в `assets/site.css`, иконка в `assets/icons/`, затем `npm run build` и `npm test`.

**Вышла версия для Windows:** дописать `win` в `get`, поправить `os` и `terms` у этой программы. Страница сама даст гостю с Windows нужную ссылку.

Фавиконы и картинки для превью ссылок собираются из `brand/` (нужны Google Chrome и ImageMagick):

```bash
sh brand/render.sh
npm run build        # обновить версию картинки в её адресе, иначе мессенджеры покажут старую
```
