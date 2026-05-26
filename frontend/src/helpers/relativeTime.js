/**
 * Format a date string as a relative time description in Chinese.
 * e.g. "最后编辑于 3 小时前"
 *
 * @param {string} dateStr - ISO date string
 * @returns {string|null} Formatted relative time string, or null if input is falsy
 */
export default function relativeTime(dateStr) {
  if (!dateStr) return null;

  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const diffMs = now - then;

  if (diffMs < 0) return "刚刚编辑";

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return "最后编辑于 刚刚";
  if (minutes < 60) return `最后编辑于 ${minutes} 分钟前`;
  if (hours < 24) return `最后编辑于 ${hours} 小时前`;
  if (days < 30) return `最后编辑于 ${days} 天前`;

  const months = Math.floor(days / 30);
  if (months < 12) return `最后编辑于 ${months} 个月前`;

  const years = Math.floor(months / 12);
  return `最后编辑于 ${years} 年前`;
}
