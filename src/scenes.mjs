// Сценки: одна на программу и отдельные для истории созвона. Размеры в em, масштаб задаёт .art > div в site.css.
import { icon } from './icons.mjs';

const mark = (text) => `<mark>${text}</mark>`;
const ok = (text) => `<span class="k-ok">${icon('check')}${text}</span>`;
const bars = (n, height) => Array.from({ length: n }, (_, i) => `<i style="--h:${height(i)}%;--i:${i}"></i>`).join('');
const voice = (i) => Math.trunc(14 + Math.abs(Math.sin(i * 0.55) * Math.sin(i * 0.17 + 1)) * 82);
const noise = (i) => 30 + ((i * 7919) % 61);

// t({ ru, en }) выбирает язык, root ведёт к корню сайта
export function scenes(t, root) {
  const img = (cls, file, w, h) => `<img${cls && ` class="${cls}"`} src="${root}assets/scenes/${file}" alt="" width="${w}" height="${h}" loading="lazy">`;
  const promise = t({ ru: 'Сделаем экспорт в CSV к пятнице', en: 'We’ll have the CSV export by Friday' });
  const csv = t({ ru: 'Экспорт в CSV', en: 'CSV export' });
  const anna = t({ ru: 'Аня', en: 'Anna' });
  const menubar = `<div class="w mb"><span>${t({ ru: 'Почта', en: 'Mail' })}</span><span class="grow"></span><b class="live">${t({ ru: 'Планёрка через 2 мин', en: 'Stand-up in 2 min' })}</b><span>${t({ ru: 'Пн 9:58', en: 'Mon 9:58' })}</span></div>`;
  const agenda = (last) => `${menubar}<div class="w pop"><small>${t({ ru: 'Сегодня, понедельник', en: 'Today, Monday' })}</small><div class="ln on"><em>10:00</em><span><b>${t({ ru: 'Планёрка', en: 'Stand-up' })}</b><small>Zoom · ${t({ ru: '6 человек', en: '6 people' })}</small></span><u>${t({ ru: 'Подключиться', en: 'Join' })}</u></div><div class="ln"><em>11:30</em><span><b>${t({ ru: 'Ревью релиза', en: 'Release review' })}</b><small>Teams</small></span></div><div class="ln"><em>13:00</em>${last}</div></div>`;

  const main = {
    owawidget: agenda(`<span><b>${t({ ru: 'Демо заказчику', en: 'Client demo' })}</b><small>${t({ ru: 'Новое приглашение', en: 'New invitation' })}</small></span><u>${t({ ru: 'Принять', en: 'Accept' })}</u>`),
    kelvin: `<div class="wv"><div>${bars(26, noise)}</div>${img('', 'knob.webp', 420, 420)}<div class="clean">${bars(26, voice)}</div></div><div class="wl"><span>${t({ ru: 'Офис, клавиатура, вентиляция', en: 'Office, keyboard, fans' })}</span><span>${mark(promise)}</span></div>`,
    voicegrep: `<div class="say r">${t({ ru: 'Что обещала Аня?', en: 'What did Anna promise?' })}</div><div class="tr"><p class="big"><small>${anna} · ${t({ ru: 'созвон в понедельник, 10:14', en: 'Monday’s call, 10:14' })}</small>${mark(promise)}</p><div class="thin">${bars(64, voice)}</div></div>`,
    lotsman: `<div class="say r">${t({ ru: 'Где мы по экспорту в CSV?', en: 'Where are we on the CSV export?' })}</div><div class="w brf"><div class="chips"><span>${t({ ru: 'Созвон, пн', en: 'Call, Mon' })}</span><span>${t({ ru: 'Почта', en: 'Mail' })}</span><span>${t({ ru: 'Чат', en: 'Chat' })}</span><span>Jira</span></div><p>${icon('check')}<span>${mark(t({ ru: 'Аня сдаст в пятницу', en: 'Anna delivers on Friday' }))}</span></p><p><span class="bx"></span><span>${t({ ru: 'Дима ещё не прислал требования', en: 'Dan hasn’t sent the requirements yet' })}</span></p><p class="ask">${t({ ru: 'Нужно решить: ждём его или начинаем?', en: 'To decide: wait for them or start?' })}</p></div><div class="w let"><span>${t({ ru: 'Статус.pptx', en: 'Status.pptx' })}<small>${t({ ru: '5 слайдов к комитету', en: '5 slides for the committee' })}</small></span><u>${t({ ru: 'Открыть', en: 'Open' })}</u></div>`,
    walkship: `<svg class="path" viewBox="0 0 480 300" aria-hidden="true"><path d="M20 285C130 270 60 200 170 190S300 210 290 130 380 60 470 20"/></svg><div class="say">${t({ ru: 'Давай ещё выбор колонок. Оформляй.', en: 'Let’s add a column picker. Write it up.' })}</div><div class="w spec"><small>${t({ ru: 'Спецификация', en: 'Spec' })}</small><b>${mark(csv)}</b><p>${ok(t({ ru: 'Выбор колонок', en: 'Column picker' }))}</p><p>${ok(t({ ru: 'Кириллица без «кракозябр»', en: 'Accented letters stay readable' }))}</p></div>`,
    impagent: `<div class="say r">${t({ ru: 'Протестируй', en: 'Test' })} PAY-218</div><div class="w"><div class="chips"><span>Jira</span><span>TestOps</span><span>${t({ ru: 'База', en: 'Database' })}</span><span>${t({ ru: 'Браузер', en: 'Browser' })}</span></div><p>${mark(csv)} ${t({ ru: 'проверен, 3 сценария', en: 'tested, 3 scenarios' })}</p><p>${ok(t({ ru: 'Файл скачивается', en: 'The file downloads' }))}</p><p>${ok(t({ ru: 'Кириллица читается', en: 'Accents are readable' }))}</p><p class="k-no"><i>!</i><span>${t({ ru: 'Сумма пустая: поле переименовали', en: 'Amount is empty: the field was renamed' })}</span></p><div class="two"><u>${t({ ru: 'Отправить в Jira', en: 'Send to Jira' })}</u><span>${t({ ru: 'Отклонить', en: 'Reject' })}</span></div></div>`,
    productrpg: `${img('fox', 'rpg-fox.webp', 725, 735)}<div class="w sh"><small>${t({ ru: 'Агент сказал «готово»', en: 'The agent said “done”' })}</small><b>${t({ ru: 'Пустой список даёт битый файл', en: 'An empty list makes a broken file' })}</b><span class="k-no">${icon('alert')}${t({ ru: 'Не засчитано', en: 'Not accepted' })}</span></div>`,
    seatkey: `<div class="sk"><div class="w">Obsidian</div><div class="w">Raycast</div><div class="w">${t({ ru: 'Ваш скрипт', en: 'Your script' })}</div></div><svg class="kh" viewBox="0 0 200 300" aria-hidden="true"><path d="M100 20a72 72 0 0 1 36 134l26 126H38l26-126a72 72 0 0 1 36-134Z"/></svg><div class="w ans"><small>${t({ ru: 'Отвечает ваша подписка', en: 'Your subscription answers' })}</small><b>Claude Code</b></div>`,
    yakor: `<div class="term"><p>$ npm install</p><p class="e">npm error SELF_SIGNED_CERT_IN_CHAIN</p><p class="y">${icon('check')}${t({ ru: 'Yakor добавил сертификат', en: 'Yakor added the certificate' })}</p><p>$ npm install</p><p class="g">added 214 packages in 6s</p></div>`,
    routekeeper: `${img('lan', 'lantern.svg', 464, 770)}<div class="rt"><p><b>GitHub</b><i class="a"></i><span>${t({ ru: 'прокси', en: 'proxy' })}</span></p><p><b>${t({ ru: 'Рабочая почта', en: 'Work email' })}</b><i class="b"></i><span>${t({ ru: 'напрямую', en: 'direct' })}</span></p><p><b>${t({ ru: 'Апдейтер', en: 'Updater' })}</b><i class="c"></i><span>${t({ ru: 'тупик', en: 'blocked' })}</span></p></div>`,
    copyhome: `<div class="hs"><i></i><div class="w"><p><span>${t({ ru: 'База магазина', en: 'Shop database' })}</span>${ok(t({ ru: '48 из 48 таблиц', en: '48 of 48 tables' }))}</p><p><span>${t({ ru: 'Картинки товаров', en: 'Product images' })}</span>${ok(t({ ru: '1,1 ГБ', en: '1.1 GB' }))}</p><p><span>${mark(csv)}</span>${ok(t({ ru: 'на месте', en: 'in place' }))}</p></div></div>`,
    hopkey: `${img('rab', 'rabbit.webp', 640, 622)}<div class="keys3"><kbd>⌘</kbd><kbd>⌘</kbd><span>PAY-218</span><kbd>Q</kbd></div>`,
    sash: '<div class="mac"><div class="w"><em></em><em></em><em></em><p>$ make test</p><p>412 passed</p></div></div><div class="phn"><div class="w"><p>$ make test</p><p>412 passed</p></div><span>esc</span><span>⌘</span><span>⌥</span></div>',
  };

  const call = {
    owawidget: agenda(`<span>${t({ ru: 'Свободно до 15:00', en: 'Free until 15:00' })}</span>`),
    kelvin: main.kelvin,
    voicegrep: `<div class="tr"><p><small>${t({ ru: 'Я', en: 'Me' })} · 10:13</small>${t({ ru: 'Успеем до конца недели?', en: 'Can we make it by the end of the week?' })}</p><p class="big"><small>${anna} · ${t({ ru: 'узнана по голосу', en: 'known by voice' })} · 10:14</small>${mark(promise)}</p><p><small>${t({ ru: 'Собеседник 3', en: 'Speaker 3' })} · 10:15</small>${t({ ru: 'Тогда я соберу требования.', en: 'Then I’ll gather the requirements.' })}</p><div class="thin">${bars(64, voice)}</div></div>`,
    lotsman: `<div class="w doc"><small>${t({ ru: 'Протокол планёрки', en: 'Stand-up minutes' })}</small><div class="td">${icon('check')}<span>${mark(promise)}<small>${anna} · ${t({ ru: 'срок пт', en: 'due Fri' })}</small></span></div><div class="td"><span class="bx"></span><span>${t({ ru: 'Собрать требования', en: 'Gather the requirements' })}<small>${t({ ru: 'Дима · срок вт', en: 'Dan · due Tue' })}</small></span></div></div><div class="w let"><span>${t({ ru: 'Письмо участникам готово', en: 'The email to everyone is ready' })}</span><u>${t({ ru: 'Отправить', en: 'Send' })}</u></div>`,
  };
  return { main, call };
}
