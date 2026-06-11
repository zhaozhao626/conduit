/**
 * Generate a stable fake reading views count from an article slug.
 * The same slug always produces the same number.
 */
export default function readingViews(slug) {
  if (!slug || typeof slug !== "string") return 0;

  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 5) - hash + slug.charCodeAt(i)) | 0;
  }

  return Math.abs(hash) % 10000;
}
