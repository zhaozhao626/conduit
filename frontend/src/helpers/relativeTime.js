/**
 * 将 ISO date string 转换为相对时间描述。
 * 返回值示例："5 分钟前"、"3 小时前"、"2 天前"
 * 当输入无效或距基准时间差 < 60 秒时返回 null。
 */
export function relativeTime(dateString, baseDate = new Date()) {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return null;

  const diffMs = baseDate.getTime() - date.getTime();
  if (diffMs < 0) return null;

  const seconds = Math.floor(diffMs / 1000);
  if (seconds < 60) return null;

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} 分钟前`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} 小时前`;

  const days = Math.floor(hours / 24);
  return `${days} 天前`;
}
