// Значки из lotsman-ui/src/icon-paths.ts: сетка 16, одна линия. Новые берём оттуда же.
const PATHS = {
  alert: 'M8 2l6.5 11.5h-13zM8 6.5v3M8 11.5h.01',
  check: 'M3 8.5l3 3 7-7',
};
export const icon = (name) => `<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="${PATHS[name]}"/></svg>`;
