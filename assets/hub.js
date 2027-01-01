// Список помех: нажатие вычёркивает строку и открывает решение. Без скрипта всё то же лежит ниже на странице.
(() => {
  const split = document.querySelector('.split'), items = [...split.querySelectorAll('.it')], counter = split.querySelector('.cnt');
  const wide = matchMedia('(min-width: 1001px)'), still = matchMedia('(prefers-reduced-motion: reduce)');
  const messages = JSON.parse(counter.dataset.messages);
  const FIRST = document.documentElement.classList.contains('win') ? 'lotsman' : 'owawidget';
  const isOpen = (el) => el.classList.contains('on');
  // пример, открытый при загрузке, в счёт не идёт: первое нажатие гостя его снимает
  let last = null, sample = false, timer = 0;

  function say() {
    counter.textContent = sample ? counter.dataset.sample : messages[items.filter((x) => x.classList.contains('done')).length];
  }
  function pick(id) {
    clearTimeout(timer);
    split.classList.remove('demo');
    const el = items.find((x) => x.dataset.id === id), same = isOpen(el);
    if (sample) {
      sample = false;
      if (!same) items.forEach((x) => x.classList.remove('done'));
    }
    if (wide.matches && same) return say();
    // на телефоне прежнее решение закрывается сразу, а строка под пальцем остаётся на месте
    const open = !wide.matches && items.find((x) => x !== el && isOpen(x))?.querySelector('.sol');
    const top = el.getBoundingClientRect().top;
    if (open) open.style.transition = 'none';
    items.forEach((x) => {
      const on = x === el && !same;
      x.classList.toggle('was', x === last && !on && !same);
      x.classList.toggle('on', on);
      if (on) x.classList.add('done');
      x.firstElementChild.setAttribute('aria-expanded', on);
    });
    if (!same) { last = el; split.className = `split c-${id}`; }
    if (open) {
      scrollBy({ top: el.getBoundingClientRect().top - top, behavior: 'instant' });
      open.style.transition = '';
    }
    say();
  }
  items.forEach((x) => { x.firstElementChild.onclick = () => pick(x.dataset.id); });

  // Показ: через секунду первая строка зачёркивается сама. Один раз на человека; нажал раньше, показа нет
  const KEY = 'ws-demo';
  const seen = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const remember = () => { try { localStorage.setItem(KEY, '1'); } catch { /* без хранилища показ повторится */ } };
  const example = () => { pick(FIRST); sample = true; say(); };
  const play = () => {
    timer = setTimeout(() => {
      if (!wide.matches) return;
      example();
      split.classList.add('demo');
      remember();
    }, 1100);
  };

  // ссылка вида /#voicegrep открывает эту программу
  const linked = () => items.find((x) => x.id === location.hash.slice(1));
  function openLinked() {
    const el = linked();
    if (!el) return false;
    if (!isOpen(el) || sample) pick(el.dataset.id);
    if (!wide.matches) el.scrollIntoView();
    return true;
  }
  addEventListener('hashchange', openLinked);

  if (!openLinked() && wide.matches) {
    if (seen() || still.matches) example();
    else {
      counter.textContent = counter.dataset.before;
      if (document.hidden) document.addEventListener('visibilitychange', play, { once: true });
      else play();
    }
  }
  // окно стало широким, а открытого решения нет: справа не должно быть пусто
  wide.onchange = () => {
    if (!wide.matches || items.some(isOpen)) return;
    if (last) pick(last.dataset.id);
    else example();
  };

  // карточки созвона наезжают друг на друга: при переходе с клавиатуры показываем ту, где стоит фокус
  const deck = document.querySelector('.deck2'), cards = [...deck.children];
  deck.addEventListener('focusin', (e) => {
    const i = cards.findIndex((card) => card.contains(e.target));
    if (i < 0 || !wide.matches || !e.target.matches(':focus-visible')) return;
    const gap = parseFloat(getComputedStyle(deck).rowGap);
    const top = cards.slice(0, i).reduce((sum, card) => sum + card.offsetHeight + gap, deck.getBoundingClientRect().top);
    scrollBy({ top: top - 20, behavior: 'instant' });
  });

  // подборки листаются вбок только на телефоне, и только там им нужен фокус
  const swipe = matchMedia('(max-width: 700px)');
  document.querySelectorAll('.deck2, .gr').forEach((x) => x.addEventListener('focusin', (e) => {
    const card = e.target.closest('.pl');
    if (card && swipe.matches && e.target.matches(':focus-visible')) card.scrollIntoView({ inline: 'start', block: 'nearest', behavior: 'instant' });
  }));
  const focusable = () => document.querySelectorAll('.deck2, .gr').forEach((x) => { if (swipe.matches) x.tabIndex = 0; else x.removeAttribute('tabindex'); });
  swipe.onchange = focusable;
  focusable();
})();
