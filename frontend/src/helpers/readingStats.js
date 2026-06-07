export default function calculateReadingStats(markdownText) {
  if (!markdownText) {
    return { wordCount: 0, readingTime: 0 };
  }

  // Strip markdown syntax to get plain text
  const plainText = markdownText
    .replace(/```[\s\S]*?```/g, "")       // fenced code blocks
    .replace(/`[^`]*`/g, "")               // inline code
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")  // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links: keep text, remove URL
    .replace(/^#{1,6}\s+/gm, "")           // headings
    .replace(/(\*\*|__)(.*?)\1/g, "$2")    // bold
    .replace(/(\*|_)(.*?)\1/g, "$2")       // italic
    .replace(/~~(.*?)~~/g, "$1")           // strikethrough
    .replace(/^>\s+/gm, "")                // blockquotes
    .replace(/^[-*_]{3,}\s*$/gm, "")       // horizontal rules
    .replace(/^[\s]*[-*+]\s+/gm, "")       // unordered list markers
    .replace(/^[\s]*\d+\.\s+/gm, "")       // ordered list markers
    .replace(/<[^>]*>/g, "");              // HTML tags

  // Count Chinese characters
  const chineseChars = plainText.match(/[\u4e00-\u9fff]/g);
  const chineseCount = chineseChars ? chineseChars.length : 0;

  // Count English words (remove Chinese chars first, then split by whitespace)
  const englishText = plainText.replace(/[\u4e00-\u9fff]/g, "");
  const englishWords = englishText.split(/\s+/).filter((w) => w.length > 0);
  const englishCount = englishWords.length;

  const wordCount = chineseCount + englishCount;
  const readingTime = Math.max(1, Math.ceil(wordCount / 400));

  return { wordCount, readingTime };
}
