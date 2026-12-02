/**
 * Formats a local Date instance as YYYY-MM-DD without UTC timezone drift.
 */
export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Parses a YYYY-MM-DD key into a local Date at midnight.
 */
export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

/**
 * Returns today's YYYY-MM-DD key in the user's local timezone.
 */
export function getTodayDateKey(now: Date = new Date()): string {
  return toDateKey(now);
}

/**
 * Adds a signed number of calendar days to a YYYY-MM-DD key.
 */
export function addDaysToKey(dateKey: string, deltaDays: number): string {
  const dt = parseDateKey(dateKey);
  dt.setDate(dt.getDate() + deltaDays);
  return toDateKey(dt);
}

/**
 * Formats a YYYY-MM-DD key into Vietnamese display (e.g. "T4, 02/12/2026").
 */
export function formatDateKeyVi(dateKey: string): string {
  const labels = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const dt = parseDateKey(dateKey);
  const dd = String(dt.getDate()).padStart(2, '0');
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  return `${labels[dt.getDay()]}, ${dd}/${mm}/${dt.getFullYear()}`;
}
