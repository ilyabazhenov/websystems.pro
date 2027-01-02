// Сценки: одна на программу, стоит в её плитке над подписью. Размеры и вид в assets/site.css, .a-<id>.
import { icon } from './icons.mjs';

const mark = (text) => `<mark>${text}</mark>`;
const ok = (text) => `<p class="k-ok">${icon('check')}${text}</p>`;
const bars = (n, height) => Array.from({ length: n }, (_, i) => `<i style="--h:${height(i)}%;--i:${i}"></i>`).join('');
const voice = (i) => Math.trunc(14 + Math.abs(Math.sin(i * 0.55) * Math.sin(i * 0.17 + 1)) * 82);
const noise = (i) => 30 + ((i * 7919) % 61);
const line = (d, cls = '') => `<svg class="lines${cls}" viewBox="0 0 80 120" preserveAspectRatio="none"><path d="${d}"/></svg>`;
const wire = line('M0 60H80', ' one');

// t({ ru, en }) выбирает язык, root ведёт к корню сайта
export function scenes(t, root) {
  const img = (file, w, h) => `<img src="${root}assets/scenes/${file}" alt="" width="${w}" height="${h}" loading="lazy">`;
  const screen = (cls) => `<div class="${cls}"><p>${t({ ru: 'Отчёт.xlsx', en: 'Report.xlsx' })}</p><i style="--h:45%"></i><i style="--h:70%"></i><i style="--h:55%"></i><i style="--h:95%"></i></div>`;

  return {
    owawidget: `<div class="w mb"><span>${t({ ru: 'Почта', en: 'Mail' })}</span><b>${t({ ru: 'Планёрка через 2 мин', en: 'Stand-up in 2 min' })}</b><span>${t({ ru: 'Пн 9:58', en: 'Mon 9:58' })}</span></div><div class="w pop"><div class="ln"><em>10:00</em><span><b>${t({ ru: 'Планёрка', en: 'Stand-up' })}</b><small>Zoom · ${t({ ru: '6 человек', en: '6 people' })}</small></span><u>${t({ ru: 'Подключиться', en: 'Join' })}</u></div></div>`,
    kelvin: `<div class="wv">${bars(8, noise)}</div>${img('knob.webp', 420, 420)}<div class="wv clean">${bars(8, voice)}</div>`,
    // Аня обещала тексты на созвоне, Lotsman в соседней плитке это помнит
    voicegrep: `<p><small>${t({ ru: 'Аня · понедельник, 10:14', en: 'Anna · Monday, 10:14' })}</small>${mark(t({ ru: 'Пришлю тексты к пятнице', en: 'I’ll send the copy by Friday' }))}</p><div class="thin">${bars(43, voice)}</div>`,
    lotsman: `<p class="say">${t({ ru: 'Где мы по новому сайту?', en: 'Where are we on the new site?' })}</p><div class="w"><div class="chips"><span>${t({ ru: 'Созвон, пн', en: 'Call, Mon' })}</span><span>${t({ ru: 'Почта', en: 'Mail' })}</span><span>${t({ ru: 'Чат', en: 'Chat' })}</span><span>Jira</span></div><p class="td">${icon('check')}<span>${t({ ru: 'Макеты готовы', en: 'The designs are ready' })}</span></p><p class="td"><span class="bx"></span><span>${mark(t({ ru: 'Аня пришлёт тексты к пятнице', en: 'Anna sends the copy by Friday' }))}</span></p></div>`,
    walkship: `<p class="bb">${t({ ru: 'Добавь выбор колонок. Оформляй', en: 'Add a column picker. Write it up' })}</p><p class="bb me2">${icon('check')}${t({ ru: 'Код уже пишется', en: 'Writing the code' })}</p>`,
    impagent: `<p class="say">${t({ ru: 'Проверь задачу', en: 'Test ticket' })} PAY-218</p><div class="w"><div class="chips"><span>Jira</span><span>TestOps</span><span>${t({ ru: 'База', en: 'Database' })}</span><span>${t({ ru: 'Браузер', en: 'Browser' })}</span></div><p>${mark(t({ ru: 'Экспорт в CSV', en: 'CSV export' }))} ${t({ ru: 'проверен, 3 сценария', en: 'tested, 3 scenarios' })}</p>${ok(t({ ru: 'Кириллица читается', en: 'Accents are readable' }))}<p class="k-no"><i>!</i>${t({ ru: 'Сумма пустая: поле переименовали', en: 'Amount is empty: the field was renamed' })}</p></div>`,
    productrpg: img('rpg-fox.webp', 725, 735),
    seatkey: `<ul><li>Obsidian</li><li>Raycast</li><li>${t({ ru: 'Ваш скрипт', en: 'Your script' })}</li></ul>${line('M0 18C50 18 30 60 80 60M0 60H80M0 102C50 102 30 60 80 60')}<svg class="kh" viewBox="0 0 200 300"><path d="M100 20a72 72 0 0 1 36 134l26 126H38l26-126a72 72 0 0 1 36-134Z"/></svg>${wire}<p class="sub"><small>${t({ ru: 'Ваша подписка', en: 'Your subscription' })}</small><b>Claude Code</b></p>`,
    yakor: `<div class="term"><p>$ npm install</p><p class="e">npm error SELF_SIGNED_CERT_IN_CHAIN</p><p class="y">${icon('check')}${t({ ru: 'Yakor добавил сертификат', en: 'Yakor added the certificate' })}</p></div>`,
    routekeeper: `${img('lantern.svg', 464, 770)}<ul><li><b>GitHub</b><span>${t({ ru: 'через прокси', en: 'via proxy' })}</span></li><li><b>${t({ ru: 'Почта', en: 'Mail' })}</b><span>${t({ ru: 'напрямую', en: 'direct' })}</span></li><li><b>${t({ ru: 'Чужая программа', en: 'Unknown app' })}</b><span class="no">${t({ ru: 'нельзя', en: 'blocked' })}</span></li></ul>`,
    copyhome: `<i class="roof"></i><div class="house"><small>${t({ ru: 'Копия за сегодня, 3:00', en: 'Today’s copy, 3:00' })}</small><b>${icon('check')}${t({ ru: 'Всё цело', en: 'All intact' })}</b></div>`,
    hopkey: `${img('rabbit.webp', 640, 622)}<p><kbd>⌘</kbd><kbd>⌘</kbd></p>`,
    sash: `${screen('scr mac')}${wire}${screen('scr phn')}`,
  };
}
