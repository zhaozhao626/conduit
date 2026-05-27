export default function dateFormatter(date) {
  return new Date(date).toLocaleDateString("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * 判断文章是否被编辑过
 * @param {string} createdAt - ISO 时间字符串
 * @param {string} updatedAt - ISO 时间字符串
 * @returns {boolean} - 差异超过 3 秒返回 true
 */
export function isEdited(createdAt, updatedAt) {
  if (!createdAt || !updatedAt) return false
  const created = new Date(createdAt).getTime()
  const updated = new Date(updatedAt).getTime()
  return (updated - created) > 3000
}
