function readingCountFromSlug(slug) {
  if (!slug) return 0;

  let hash = 5381;
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 5) + hash) + slug.charCodeAt(i);
  }

  return Math.abs(hash) % 900 + 100;
}

export default readingCountFromSlug;
