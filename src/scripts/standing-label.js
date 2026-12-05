// Shared by EventCard.astro (build), event-card-render.js (client) and the detail pages.
// weekdays use JS numbering (0 = Sunday), as written by the pipeline.
const PLURAL = ['Sonntags', 'Montags', 'Dienstags', 'Mittwochs', 'Donnerstags', 'Freitags', 'Samstags'];
const SHORT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const ORDER = [1, 2, 3, 4, 5, 6, 0]; // Monday first

export function standingLabel(weekdays) {
  if (!Array.isArray(weekdays)) return null;
  const days = [...new Set(weekdays.filter((d) => Number.isInteger(d) && d >= 0 && d <= 6))];
  if (days.length === 0) return null;
  if (days.length === 7) return 'Täglich';
  if (days.length === 1) return PLURAL[days[0]];
  const pos = ORDER.map((d, i) => (days.includes(d) ? i : -1)).filter((i) => i >= 0);
  const run = pos.every((p, i) => i === 0 || p === pos[i - 1] + 1);
  if (pos.length >= 3 && run) return SHORT[ORDER[pos[0]]] + '–' + SHORT[ORDER[pos[pos.length - 1]]];
  return pos.map((p) => SHORT[ORDER[p]]).join(', ');
}

// Upcoming closed dates only, e.g. "23.12., 30.12., 06.01.2027" (year only when it is not the current one).
export function exceptLabel(dates, todayIso) {
  if (!Array.isArray(dates)) return null;
  const up = dates.filter((d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && d >= todayIso).sort();
  if (!up.length) return null;
  const year = todayIso.slice(0, 4);
  const fmt = (d) => { const [y, m, dd] = d.split('-'); return dd + '.' + m + '.' + (y === year ? '' : y); };
  return up.slice(0, 6).map(fmt).join(', ') + (up.length > 6 ? ' …' : '');
}
