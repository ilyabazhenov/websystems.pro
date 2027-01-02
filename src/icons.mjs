// Значки из lotsman-ui/src/icon-paths.ts: сетка 16, одна линия. Новые берём оттуда же.
const PATHS = {
  check: 'M3 8.5l3 3 7-7',
  out: 'M5 11l6-6M6 5h5v5',
};
export const icon = (name) => `<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="${PATHS[name]}"/></svg>`;
