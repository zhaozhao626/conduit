/**
 * Calculate reading statistics from markdown text.
 * Strips markdown syntax, counts Chinese characters + English words,
 * and estimates reading time.
 */
export default function calculateReadingStats(markdownText) {
  if (!markdownText) {
    return { wordCount: 0, readingTime: 1 };
  }

  // Strip markdown syntax
  let text = markdownText
    .replace(/```[\s\S]*?```/g, "") // fenced code blocks
    .replace(/`[^`]*`/g, "") // inline code
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links (keep text)
    .replace(/^#{1,6}\s+/gm, "") // headings
    .replace(/(\*{1,3}|_{1,3})(.*?)\1/g, "$2") // bold/italic
    .replace(/~~(.*?)~~/g, "$1") // strikethrough
    .replace(/^>\s+/gm, "") // blockquotes
    .replace(/^[-*_]{3,}\s*$/gm, "") // horizontal rules
    .replace(/^[\s]*[-*+]\s+/gm, "") // unordered list markers
    .replace(/^[\s]*\d+\.\s+/gm, "") // ordered list markers
    .replace(/<[^>]*>/g, ""); // HTML tags

  // Count Chinese characters
  const chineseChars = text.match(/[\u4e00-\u9fff]/g) || [];
  const chineseCount = chineseChars.length;

  // Remove Chinese chars, count English words
  const englishText = text.replace(/[\u4e00-\u9fff]/g, " ");
  const englishWords = englishText
    .split(/\s+/)
    .filter((w) => w.length > 0);
  const englishCount = englishWords.length;

  const wordCount = chineseCount + englishCount;
  const readingTime = Math.max(1, Math.ceil(wordCount / 400));

  return { wordCount, readingTime };
}
