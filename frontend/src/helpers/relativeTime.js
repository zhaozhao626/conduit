export default function relativeTime(date, baseDate) {
  if (!date) return null;
  const d = new Date(date);
  if (isNaN(d.getTime())) return null;
  const base = baseDate ? new Date(baseDate) : new Date();
  const diffMs = base.getTime() - d.getTime();
  if (diffMs < 0) return null; // future date
  if (diffMs < 60 * 1000) return null; // < 60s → null (handled by component)
  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);
  if (minutes < 60) return `${minutes} 分钟前`;
  if (hours < 24) return `${hours} 小时前`;
  if (days < 30) return `${days} 天前`;
  if (months < 12) return `${months} 个月前`;
  return `${years} 年前`;
}
