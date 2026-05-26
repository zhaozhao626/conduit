/**
 * Deterministic reading count helper.
 * Generates a fake but consistent reading count from an article slug.
 */

/**
 * Generate a deterministic fake reading count from a slug string.
 * Uses a djb2-style hash to produce a deterministic integer in the
 * range 100-99999. The same slug always returns the same count.
 *
 * @param {string} slug - Article slug
 * @returns {number} Reading count between 100 and 99999
 */
export function getReadingCount(slug) {
  if (!slug) return 100;

  // djb2 hash
  let hash = 5381;
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 5) + hash + slug.charCodeAt(i)) & 0xffffffff;
  }

  // Map to range 100–99999
  const positive = Math.abs(hash);
  return 100 + (positive % 99900);
}
