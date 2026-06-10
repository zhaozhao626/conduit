/**
 * Formats a date into a relative time string in Chinese (e.g., "2 小时前").
 * Returns null if the input is invalid.
 *
 * @param {string|number|Date} date - The date to format.
 * @param {Date} [now] - Optional reference date (defaults to Date.now()).
 * @returns {string|null}
 */
export default function relativeTimeFormatter(date, now) {
  if (date === null || date === undefined) return null;

  const nowMs = now instanceof Date ? now.getTime() : Date.now();
  const then = new Date(date).getTime();
  const diffMs = nowMs - then;

  if (isNaN(diffMs)) return null;
  if (diffMs < 0) return "刚刚";

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (seconds < 60) return "刚刚";
  if (minutes < 60) return `${minutes} 分钟前`;
  if (hours < 24) return `${hours} 小时前`;
  if (days < 7) return `${days} 天前`;
  if (weeks < 5) return `${weeks} 周前`;
  if (months < 12) return `${months} 个月前`;

  // Fallback to YYYY-MM-DD for very old dates
  const d = new Date(date);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}
