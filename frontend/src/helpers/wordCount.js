/**
 * Calculate character count and estimated reading time for article body.
 * Handles both Chinese and English text.
 *
 * - Chinese characters: ~400 chars/minute reading speed
 * - English words: ~200 words/minute (avg 5 chars/word)
 * - Mixed content: weighted average
 */
function wordCount(body) {
  if (!body) {
    return { charCount: 0, readMinutes: 0 };
  }

  // Remove markdown syntax for more accurate count
  const plainText = body
    .replace(/#{1,6}\s/g, '')       // headers
    .replace(/\*{1,3}([^*]+)\*{1,3}/g, '$1') // bold/italic
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // links
    .replace(/`([^`]+)`/g, '$1')     // inline code
    .replace(/```[\s\S]*?```/g, '')  // code blocks
    .replace(/>\s/g, '')             // blockquotes
    .replace(/[-*+]\s/g, '')         // list items
    .replace(/\n+/g, ' ')           // newlines to spaces
    .trim();

  const charCount = plainText.length;

  if (charCount === 0) {
    return { charCount: 0, readMinutes: 0 };
  }

  // Count Chinese characters
  const chineseChars = (plainText.match(/[\u4e00-\u9fff]/g) || []).length;
  // Non-Chinese characters (approximate English words)
  const nonChineseChars = charCount - chineseChars;
  const englishWords = nonChineseChars / 5; // avg word length ~5

  // Reading speed: ~400 Chinese chars/min, ~200 English words/min
  const readMinutes = Math.max(1, Math.ceil(
    (chineseChars / 400) + (englishWords / 200)
  ));

  return { charCount, readMinutes };
}

export default wordCount;
