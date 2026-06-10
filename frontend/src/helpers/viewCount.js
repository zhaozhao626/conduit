/**
 * Generate a deterministic fake view count based on article slug.
 * Returns a number between 100 and 5000.
 */
function viewCount(slug) {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 5) - hash + slug.charCodeAt(i)) | 0;
  }
  return (Math.abs(hash) % 4901) + 100;
}

export default viewCount;
