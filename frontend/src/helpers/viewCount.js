/**
 * Generate a deterministic fake view count based on article slug.
 * Uses a simple hash to produce consistent results for the same slug.
 */
function viewCount(slug) {
  if (!slug) return 0;

  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    const char = slug.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }

  // Map hash to a realistic view count range (100-99999)
  return Math.abs(hash % 99900) + 100;
}

export default viewCount;
