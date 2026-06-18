/**
 * Generate a deterministic fake view count based on article slug.
 * Uses djb2 hash algorithm to ensure same slug always returns same number.
 * @param {string} slug - Article slug
 * @returns {number} View count between 10 and 9999
 */
export default function generateViewCount(slug) {
  if (!slug) return 0;
  
  // djb2 hash algorithm
  let hash = 5381;
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 5) + hash) + slug.charCodeAt(i);
    hash = hash & hash; // Convert to 32bit integer
  }
  
  // Ensure positive number and map to range 10-9999
  return Math.abs(hash % 9990) + 10;
}