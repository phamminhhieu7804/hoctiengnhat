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

/**
 * Formats a YYYY-MM-DD key into short weekday + day/month (e.g. "T4 • 02/12").
 */
export function formatShortDateVi(dateKey: string): string {
  const labels = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const dt = parseDateKey(dateKey);
  const dd = String(dt.getDate()).padStart(2, '0');
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  return `${labels[dt.getDay()]} • ${dd}/${mm}`;
}

/**
 * Returns the Monday YYYY-MM-DD of the Monday-to-Sunday week containing dateKey.
 */
export function getMondayOfWeek(dateKey: string): string {
  const dt = parseDateKey(dateKey);
  const offsetFromMonday = (dt.getDay() + 6) % 7;
  return addDaysToKey(dateKey, -offsetFromMonday);
}

/**
 * Returns the 7 YYYY-MM-DD keys from Monday through Sunday for the week containing anchorDateKey.
 */
export function getWeekDateKeys(anchorDateKey: string): string[] {
  const monday = getMondayOfWeek(anchorDateKey);
  return Array.from({ length: 7 }, (_, i) => addDaysToKey(monday, i));
}
