/**
 * Generate a deterministic fake view count based on article slug.
 * Range: 50 to 9950.
 */
export function generateFakeViewCount(slug) {
  if (!slug) return 0;
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 5) - hash + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(hash % 9901) + 50;
}

/**
 * Count words in text. Chinese characters counted individually,
 * English/numbers counted by whitespace splitting.
 */
export function countWords(text) {
  if (!text || typeof text !== 'string') return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const segments = trimmed.split(/\s+/);
  let count = 0;
  for (const segment of segments) {
    const chineseChars = segment.match(/[\u4e00-\u9fff]/g);
    if (chineseChars) {
      count += chineseChars.length;
    }
    const nonChinese = segment.replace(/[\u4e00-\u9fff]/g, ' ').trim();
    if (nonChinese) {
      count += nonChinese.split(/\s+/).filter(Boolean).length;
    }
  }
  return count;
}

/**
 * Calculate estimated reading time in minutes.
 */
export function calcReadingTime(wordCount, wpm = 300) {
  if (wordCount <= 0) return 1;
  return Math.ceil(wordCount / wpm);
}
