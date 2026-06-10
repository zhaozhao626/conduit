/**
 * Generate a stable fake view count based on article slug.
 * Same slug always returns the same number in range [50, 9950].
 */
export function fakeViewCount(slug) {
  if (!slug) return 0;
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 5) - hash + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(hash % 9901) + 50;
}

/**
 * Count words in text. Chinese characters count individually,
 * English/digits split by whitespace.
 */
export function countWords(text) {
  if (!text) return 0;
  const chinese = (text.match(/[\u4e00-\u9fff]/g) || []).length;
  const withoutChinese = text.replace(/[\u4e00-\u9fff]/g, ' ');
  const english = withoutChinese.split(/\s+/).filter(w => w.length > 0).length;
  return chinese + english;
}

/**
 * Calculate reading time in minutes. 300 words/min default, minimum 1 minute.
 */
export function calcReadingTime(wordCount, wpm = 300) {
  if (wordCount <= 0) return 1;
  return Math.max(1, Math.ceil(wordCount / wpm));
}
