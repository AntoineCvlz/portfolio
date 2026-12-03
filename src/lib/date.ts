const MONTHS = ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'];

/** « 2024-01 » → « Janv. 2024 ». */
export function formatMonth(value: string) {
  const [year, month] = value.split('-').map(Number);
  return `${MONTHS[month - 1]} ${year}`;
}

/** Période d'un projet : « Janv. 2024 — Sept. 2024 », un seul mois, ou « … — Aujourd’hui » si en cours. */
export function formatPeriod(start: string, end?: string) {
  if (!end) return `${formatMonth(start)} — Aujourd’hui`;
  if (start === end) return formatMonth(start);
  return `${formatMonth(start)} — ${formatMonth(end)}`;
}
