export default function calcReadingCount(article) {
  const base = (article.favoritesCount || 0) * 17;
  const len = (article.body || article.description || '').length;
  return (base + (len % 100) + (article.title?.length || 0) * 3) || 128;
}
