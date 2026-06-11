/**
 * Calculate reading statistics from markdown text.
 * Strips markdown syntax, counts Chinese characters and English words,
 * then estimates reading time at 400 words/minute.
 */
export default function calculateReadingStats(markdownText) {
  if (!markdownText) {
    return { wordCount: 0, readingTime: 0 };
  }

  // Strip markdown syntax
  let text = markdownText
    .replace(/```[\s\S]*?```/g, "")       // fenced code blocks
    .replace(/`[^`]*`/g, "")              // inline code
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links (keep text)
    .replace(/^#{1,6}\s+/gm, "")          // headings
    .replace(/(\*\*|__)(.*?)\1/g, "$2")   // bold
    .replace(/(\*|_)(.*?)\1/g, "$2")      // italic
    .replace(/~~(.*?)~~/g, "$1")           // strikethrough
    .replace(/^>\s+/gm, "")               // blockquotes
    .replace(/^[-*_]{3,}\s*$/gm, "")      // horizontal rules
    .replace(/^[\s]*[-*+]\s+/gm, "")      // unordered list markers
    .replace(/^[\s]*\d+\.\s+/gm, "")      // ordered list markers
    .replace(/<[^>]*>/g, "");             // HTML tags

  // Count Chinese characters
  const chineseChars = text.match(/[\u4e00-\u9fff]/g) || [];
  const chineseCount = chineseChars.length;

  // Count English words (after removing Chinese characters)
  const englishText = text.replace(/[\u4e00-\u9fff]/g, " ");
  const englishWords = englishText
    .split(/\s+/)
    .filter((word) => word.length > 0);
  const englishCount = englishWords.length;

  const wordCount = chineseCount + englishCount;
  const readingTime = Math.max(1, Math.ceil(wordCount / 400));

  return { wordCount, readingTime };
}
