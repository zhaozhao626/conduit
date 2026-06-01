export default function readingStats(markdown) {
  if (!markdown || typeof markdown !== "string") {
    return { wordCount: 0, readingTime: 1 };
  }

  // Strip markdown syntax
  let text = markdown
    .replace(/```[\s\S]*?```/g, "")     // fenced code blocks
    .replace(/`[^`]*`/g, "")             // inline code
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links - keep link text
    .replace(/^#{1,6}\s+/gm, "")         // heading markers
    .replace(/(\*\*|__)(.*?)\1/g, "$2")  // bold
    .replace(/(\*|_)(.*?)\1/g, "$2")     // italic
    .replace(/~~(.*?)~~/g, "$1")         // strikethrough
    .replace(/^>\s+/gm, "")              // blockquotes
    .replace(/^[-*_]{3,}\s*$/gm, "")     // horizontal rules
    .replace(/^[\s]*[-*+]\s+/gm, "")     // unordered list markers
    .replace(/^[\s]*\d+\.\s+/gm, "")     // ordered list markers
    .replace(/<[^>]*>/g, "");            // HTML tags

  // Count Chinese characters
  const chineseChars = text.match(/[\u4e00-\u9fff]/g);
  const chineseCount = chineseChars ? chineseChars.length : 0;

  // Count English words (after removing Chinese chars)
  const englishText = text.replace(/[\u4e00-\u9fff]/g, " ");
  const englishWords = englishText.split(/\s+/).filter((w) => w.length > 0);
  const englishCount = englishWords.length;

  const wordCount = chineseCount + englishCount;
  const readingTime = Math.max(1, Math.ceil(wordCount / 400));

  return { wordCount, readingTime };
}
