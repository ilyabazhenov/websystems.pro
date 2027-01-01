# websystems.pro

Сайт [websystems.pro](https://websystems.pro/): девять приложений для Mac и инструменты для работы с ИИ-агентами, по порядку рабочего дня.

Статика без сборки: русская версия в `index.html`, английская в `en/index.html`, общие стили и скрипт в `assets/site.css` и `assets/site.js`, иконки в `assets/icons/` (исходники в PNG, на страницах — WebP 160 px, их собирает `brand/render.sh`). Шрифты Golos Text и JetBrains Mono лежат в `assets/fonts/`, страница ошибки — `404.html` (пути в ней абсолютные, GitHub Pages отдаёт её на любом уровне). Тексты правятся в обоих файлах. Локально:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Знак, фавиконы и картинка для превью ссылок собираются из HTML-исходников в `brand/` (нужны Google Chrome и ImageMagick):

```bash
sh brand/render.sh
```
